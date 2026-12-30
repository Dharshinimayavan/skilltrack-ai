import { useSearchParams } from 'react-router-dom';
import { useApi } from './useApi.js';
export function useCareer() {
  const careers = useApi('/careers'), profile = useApi('/profile');
  const [params, setParams] = useSearchParams();
  const list = careers.data && profile.data ? careers.data : null;
  const career = list && (list.find((c) => c.id === params.get('career')) || list.find((c) => c.title === profile.data.careerGoal) || list[0]);
  return { list, career, error: careers.error || profile.error, select: (id) => setParams({ career: id }) };
}
