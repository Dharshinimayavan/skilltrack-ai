const FIELDS = ['name', 'education', 'occupation', 'college', 'degree', 'specialization', 'year', 'experience', 'careerGoal', 'interests'];
export const completion = (p) => Math.round(FIELDS.filter((k) => p?.[k]?.length).length / FIELDS.length * 100);
