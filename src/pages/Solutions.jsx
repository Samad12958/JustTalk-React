
import Section2 from "../components/Solutions/Section2"
import Section1 from "../components/Solutions/Section1"
import Section3 from "../components/Solutions/Section3"
import Section4 from "../components/Solutions/Section4"
import Section5 from "../components/Solutions/Section5"
import Section6 from "../components/Solutions/Section6"
import RoleCards from "../components/Commans/RoleCards"
import Section8 from "../components/Solutions/Section8"
import Section9 from "../components/Solutions/Section9"


export default function Solutions(){


        const roleItems = [
        {"number": "01", "heading":"Founder","para":"Oversee performance & key insights."},
        {"number": "02", "heading":"Marketing","para":"Run data-driven campaigns & improve customer engagement."},
        {"number": "03", "heading":"Sales","para":"Manage leads, pipelines, and sales growth."},
        {"number": "04", "heading":"HR","para":"Handle team roles & workflow management.."},
        {"number": "05", "heading":"Customer Service","para":"Deliver exceptional support & query resolution."}
    ]

    
    return <div> 

         <Section1/>
         <Section2/>
         <Section3/> 
         <Section4/>
         <Section5/>
         <Section6/>
         <RoleCards
      title="Role-Based Features: Empower Every
      Team Member"
      subtitle="Just Tawk helps businesses assign specific roles and permissions to enhance efficiency"
      items={roleItems}
    />
         <Section8/>
        <Section9/>


    </div>
}