import Tabs from "../../../components/tabs/Tabs"
import Overview from "./Overview"
import Resources from "./Resources"
import Review from "./Review"

const TabContent =() =>{


    const tabs = [
        {
            id:"overview",
            title:"Overview",
            content:<Overview/>
        },
         {
            id:"resources",
            title:"Resources",
            content:<Resources />
        },
         {
            id:"review",
            title:"Review",
            content:"sjdhjshjshjssd"
        },

    ]
    return (
<div className="w-full">
    <Tabs tabs={tabs}/>

</div>
    )
}
export default TabContent