import { ServiceRequest, SkillPerson, Job, MatchingScore, Address } from '../types';

export function calculateDistance(loc1: { latitude: number; longitude: number }, loc2: Address): number {
  const lat1 = loc1.latitude || 21.1458;
  const lon1 = loc1.longitude || 79.0882;
  const lat2 = loc2.latitude || 21.1458;
  const lon2 = loc2.longitude || 79.0882;

  // Haversine formula calculation for realistic distance in km
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c;

  // Add realistic small road factor or fallback to minimum ~1.2 km if coincident
  return Math.max(0.8, Math.round(d * 10) / 10);
}

function calculateSkillMatch(sp: SkillPerson, request: ServiceRequest): number {
  const skillLevelMap: Record<string, number> = {
    expert: 100,
    advanced: 85,
    intermediate: 65,
    basic: 45,
  };

  const reqKeywords = request.categoryName.toLowerCase().split(/[\s/&]+/);
  const relevantSkill = sp.skills.find((s) => {
    const sName = s.name.toLowerCase();
    return reqKeywords.some((kw) => kw.length > 2 && sName.includes(kw)) ||
      sName.includes('laptop') ||
      sName.includes('computer');
  });

  if (!relevantSkill) return 40;
  return skillLevelMap[relevantSkill.level] || 60;
}

function calculateDistanceScore(distanceKm: number): number {
  // Max score for distance <= 1km, degrades over 5km
  if (distanceKm <= 1.0) return 100;
  if (distanceKm <= 2.5) return 90;
  if (distanceKm <= 4.0) return 75;
  if (distanceKm <= 5.0) return 60;
  return Math.max(20, Math.round(100 - distanceKm * 15));
}

function calculateAvailabilityScore(sp: SkillPerson, request: ServiceRequest): number {
  const urgencyMap: Record<string, number> = {
    asap: 100,
    '24h': 80,
    thisweek: 65,
  };
  const base = urgencyMap[request.urgency] || 75;
  return sp.availability.isAvailable ? base : base * 0.4;
}

function calculateJobHistoryScore(sp: SkillPerson, request: ServiceRequest, jobs: Job[]): number {
  const similarCompleted = jobs.filter(
    (j) =>
      j.skillPersonId === sp.id &&
      (j.status === 'completed' || j.status === 'rated')
  ).length;

  const totalBaseCompleted = (sp.completedJobs || 0) + similarCompleted;
  return Math.min(100, Math.max(40, totalBaseCompleted * 1.5));
}

export function matchSkillPersons(
  request: ServiceRequest,
  allSkillPersons: SkillPerson[],
  jobs: Job[] = []
): MatchingScore[] {
  const list = allSkillPersons.filter((sp) => {
    // Check if worker belongs to an active verification or has matching skill keywords
    const hasSkill = sp.skills.some((s) => {
      const sName = s.name.toLowerCase();
      return sName.includes('laptop') || sName.includes('computer') || sName.includes('hardware');
    });
    return hasSkill;
  });

  const scores: MatchingScore[] = list.map((sp) => {
    const distanceKm = calculateDistance(sp.serviceArea, request.locationAddress);
    const rawSkill = calculateSkillMatch(sp, request);
    const rawDist = calculateDistanceScore(distanceKm);
    const rawAvail = calculateAvailabilityScore(sp, request);
    const rawRating = (sp.averageRating / 5) * 100;
    const rawJobHist = calculateJobHistoryScore(sp, request, jobs);

    // Weights: Skill (40%) + Distance (25%) + Availability (15%) + Rating (10%) + History (10%)
    const totalScore = (
      rawSkill * 0.40 +
      rawDist * 0.25 +
      rawAvail * 0.15 +
      rawRating * 0.10 +
      rawJobHist * 0.10
    );

    const primarySkill = sp.skills[0];
    const skillLevelDisplay = primarySkill
      ? `${primarySkill.level.charAt(0).toUpperCase() + primarySkill.level.slice(1)} ${primarySkill.name}`
      : 'Hardware Technician';

    const matchReason = `${skillLevelDisplay} • ${distanceKm.toFixed(1)} km away in ${request.locationAddress.district || 'Nagpur'} • ${sp.averageRating}★ (${sp.totalReviews} reviews)`;

    return {
      skillPersonId: sp.id,
      technician: sp,
      score: Math.round(totalScore),
      skillMatch: Math.round(rawSkill),
      distanceScore: Math.round(rawDist),
      availabilityScore: Math.round(rawAvail),
      ratingScore: Math.round(rawRating),
      jobHistoryScore: Math.round(rawJobHist),
      matchReason,
      distanceKm,
    };
  });

  // Sort descending by total score
  return scores.sort((a, b) => b.score - a.score);
}
