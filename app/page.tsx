import { redirect } from 'next/navigation';

/** ThinkBox opens straight into the learner app. The product / sign-in page lives at /about. */
export default function Home() {
  redirect('/system');
}
