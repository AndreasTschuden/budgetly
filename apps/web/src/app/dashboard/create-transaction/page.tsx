import React from 'react'

import { CreateTransactionForm } from '@/components/app/forms/CreateTransactionForm'
import { getCategories } from "@/actions/create-transaction";



const CreateTransaction = async () => {

  const categories : CategoriesFetchType = await getCategories();

  return (
    <>
    <CreateTransactionForm categories={categories}/>
    </>
  )
}

export default CreateTransaction