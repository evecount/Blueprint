import QuizClientPage from '@/components/quiz/QuizClientPage';

export default async function QuizPage({ params }: { params: { id: string } }) {
  return <QuizClientPage resourceId={params.id} />;
}
