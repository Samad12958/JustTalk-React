import Part1 from "../components/Features/Part1"
import Table from "../components/Features/Table"
import RoleCards from "../components/Commans/RoleCards"
import Part2 from "../components/Features/Part2"


export default function Features(){

     const roleItems = [
        {"number": "01", "heading":"24/7 Availability","para":"Keep communication channels open round the clock."},
        {"number": "02", "heading":"Trained Agents","para":"Skip training costs; agents are ready to handle calls immediately."},
        {"number": "03", "heading":"Multilingual Support","para":"Support in 7 Indian languages, included in every plan."},
        {"number": "04", "heading":"Instant Setup","para":"Go live in just 5 minutes—no delays, no downtime."},
        {"number": "05", "heading":"Transparent Pricing","para":"Budget-friendly plans with no hidden charges."}
    ]



    return (
        <div className="features">
            <Part1/>
            <Table/>
             <RoleCards
                  title="Role-Based Features: Empower Every
                  Team Member"
                  subtitle="Just Tawk helps businesses assign specific roles and permissions to enhance efficiency"
                  items={roleItems}
                />
              
                <Part2/>

        </div>
    )
}