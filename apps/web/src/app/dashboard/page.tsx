import React from 'react'
import { ExpenseVSIncomeChart } from "@/components/app/charts/ExpenseVSIncomeChart"
import { getBarChartData } from "@/actions/chart"


const Dashboard = async () => {

  const result = await getBarChartData()

  return (
    <div>
      <ExpenseVSIncomeChart data={result}/>
    </div>
  )
}

export default Dashboard