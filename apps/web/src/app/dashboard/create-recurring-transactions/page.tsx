import React from "react";
import { getCategories } from "@/actions/create-transaction";
import { CreateRecurringTransactionsForm } from "@/components/app/forms/CreateRecurringTransactionsForm";

const CreateRecurringTransactions = async () => {
	const categories = await getCategories();

	return (
		<section className="w-full px-4 py-6">
			<CreateRecurringTransactionsForm categories={categories} />
		</section>
	);
};

export default CreateRecurringTransactions;
