import { Link } from 'react-router-dom';
import { PagePlaceholder } from '@/components/shared/page-placeholder';
export function SignupPage() { return <PagePlaceholder title="Create your account" description="Set up your CoachingHub workspace."><Link className="mt-6 inline-block text-primary underline" to="/auth/login">Back to sign in</Link></PagePlaceholder>; }
