import 'dotenv/config'
import { GeppettoService } from "./services/GeppettoService";

const geppetto = new GeppettoService()

/* geppetto.ask("Are you available through API?").then(response => {
  console.log(response)
  console.log("---")
  console.log(response.output_text)
}) */