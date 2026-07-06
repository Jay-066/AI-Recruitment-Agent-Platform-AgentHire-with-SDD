import { JobForm } from '@/features/jobs/JobForm';
import { SectionHeading } from '@/components/ui';

export default function CreateJobPage() {
  return (
    <div className='space-y-6'>
      <SectionHeading
        eyebrow='Jobs'
        title='Create a hiring specification'
        description='The backend will use this job data and the JSON spec rules to drive the workflow and scoring.'
      />
      <JobForm />
    </div>
  );
}
