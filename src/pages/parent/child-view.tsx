import { useParams } from 'react-router-dom';
import { PagePlaceholder } from '@/components/shared/page-placeholder';
export function ParentChildView() { const { id } = useParams(); return <PagePlaceholder title="Child overview" description={`Review progress and updates for student ${id ?? ''}.`} />; }
