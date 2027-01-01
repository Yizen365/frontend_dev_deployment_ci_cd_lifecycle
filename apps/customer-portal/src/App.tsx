import { Button } from "@repo/ui"
import { formatCurrency } from "@repo/utils"

function App() {


  return (
    <>
      <h1>Complete Monorepo</h1>
      <Button onClick={() => {alert(formatCurrency(123))}}/>
    </>
  )
}

export default App
