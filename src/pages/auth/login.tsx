import { Link } from 'react-router-dom';
import { PagePlaceholder } from '@/components/shared/page-placeholder';
export function LoginPage() { return <PagePlaceholder title="Welcome back" description="Sign in to continue to your CoachingHub workspace."><Link className="mt-6 inline-block text-primary underline" to="/auth/signup">Create an account</Link></PagePlaceholder>; }
