import React from "react";
import { getCategories } from "@/actions/create-transaction";
import { CreateTransactionForm } from "@/components/app/forms/CreateTransactionForm";

const CreateTransaction = async () => {
	const categories: CategoriesFetchType = await getCategories();

	return (
		<>
			<CreateTransactionForm categories={categories} />
		</>
	);
};

export default CreateTransaction;
