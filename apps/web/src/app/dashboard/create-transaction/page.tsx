import React from 'react'

import { CreateTransactionForm } from '@/components/app/forms/CreateTransactionForm'
import { getCategories } from "@/app/actions/create-transaction";
import { TransactionFormValues } from "@/lib/zod"



const CreateTransaction = async () => {

  const categories : CategoriesFetchType = await getCategories();

  return (
    <>
    <CreateTransactionForm categories={categories}/>
    </>
  )
}

export default CreateTransaction