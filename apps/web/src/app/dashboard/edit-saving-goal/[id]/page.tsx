import { getSavingGoalById } from "@/actions/saving-goals";
import { EditSavingGoalForm } from "@/components/app/forms/EditSavingGoalForm";
import { notFound } from "next/navigation";

type EditSavingGoalPageProps = {
  params: Promise<{ id: string }>;
};

const EditSavingGoalPage = async ({ params }: EditSavingGoalPageProps) => {
  const { id } = await params;
  const goal = await getSavingGoalById(id);

  if (!goal) {
    notFound();
  }

  return (
    <section className="w-full px-4 py-6">
      <EditSavingGoalForm goal={goal} />
    </section>
  );
};

export default EditSavingGoalPage;
