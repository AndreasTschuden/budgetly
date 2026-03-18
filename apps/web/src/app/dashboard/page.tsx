import React from 'react'
import { ExpenseVSIncomeChart } from "@/components/app/charts/ExpenseVSIncomeChart"
import { IncomeVsExpenseDoughnut } from "@/components/app/charts/IncomeVsExpenseDoughnut"
import { getBarChartData, getIncomeVsExpenseTotal } from "@/actions/chart"


const Dashboard = async () => {

  const lineChartData = await getBarChartData()
  const doughnutData = await getIncomeVsExpenseTotal()

  return (
    <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-stretch">
      <div className="min-w-0 flex-[2]">
        <ExpenseVSIncomeChart data={lineChartData}/>
      </div>
      <div className="min-w-0 flex-1">
        <IncomeVsExpenseDoughnut data={doughnutData}/>
      </div>
    </div>
  )
}

export default Dashboard
