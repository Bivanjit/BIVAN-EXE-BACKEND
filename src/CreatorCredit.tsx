import {ArrowRight,BookOpen,ChartNoAxesCombined,Compass,GraduationCap,Layers3,Sparkles,Target} from "lucide-react";
import {Link} from "react-router-dom";
import "./creator-credit.css";

const highlights=[
 {icon:BookOpen,title:"Study resources",copy:"Explore Assam CEE guidance, syllabus references and Physics, Chemistry and Mathematics preparation resources."},
 {icon:Target,title:"Practice and PYQs",copy:"Find chapter-wise practice entry points and published previous-year question papers to support focused revision."},
 {icon:ChartNoAxesCombined,title:"Exam intelligence",copy:"Review chapter trends, exam-difficulty insights and historical references to understand the exam more clearly."},
 {icon:Compass,title:"Admission planning",copy:"Explore college and branch information, cutoff references, counselling guides and planning tools."},
 {icon:Layers3,title:"Android app experience",copy:"Discover additional learning, practice, mock-test and progress features available through the SmartPrep Axom app."}
];

export default function CreatorCredit(){
 return <main className="creator-credit-page">
  <section className="creator-credit-hero">
   <div className="creator-credit-orb creator-credit-orb-one"/>
   <div className="creator-credit-orb creator-credit-orb-two"/>
   <div className="creator-credit-kicker"><Sparkles size={15}/> CREATOR CREDIT</div>
   <h1>Meet <span>Ronin.</span></h1>
   <p className="creator-credit-lead">The creator behind this SmartPrep Axom experience.</p>
   <div className="creator-credit-signature">
    <div className="creator-credit-avatar"><Sparkles size={27}/></div>
    <div><strong>RONIN</strong><span>Creator · SmartPrep Axom</span></div>
   </div>
   <div className="creator-credit-scroll">A little about the platform <span>↓</span></div>
  </section>
  <section className="creator-credit-section">
   <div className="creator-credit-intro">
    <span>ABOUT THE WEBSITE</span>
    <h2>One space for the Assam CEE preparation journey.</h2>
    <p>SmartPrep Axom is an independent educational platform focused on helping Assam CEE aspirants prepare with more structure. It brings learning resources, question practice, exam insights and admission-planning references together in one place.</p>
   </div>
   <div className="creator-credit-grid">
    {highlights.map((item,index)=><article className="creator-credit-card" key={item.title}>
     <div className={"creator-credit-icon creator-credit-icon-"+index}><item.icon size={22}/></div>
     <span>0{index+1}</span><h3>{item.title}</h3><p>{item.copy}</p>
    </article>)}
   </div>
  </section>
  <section className="creator-credit-section creator-credit-purpose">
   <div><span>THE PURPOSE</span><h2>Make preparation easier to navigate.</h2><p>From understanding the exam to practising questions and exploring admission references, the aim is to make useful next steps easier to find. The platform continues to evolve as resources and features are improved.</p></div>
   <div className="creator-credit-note"><GraduationCap size={32}/><strong>Built around the Assam CEE learner.</strong><small>Learn · Practise · Analyse · Plan</small></div>
  </section>
  <section className="creator-credit-section creator-credit-end">
   <span>EXPLORE SMARTPREP AXOM</span><h2>Your preparation journey starts with the next step.</h2>
   <p>Browse the public study resources, explore the CEE workspace or learn more about the platform.</p>
   <div className="creator-credit-actions">
    <Link to="/assam-cee-2027">Explore the CEE guide <ArrowRight size={16}/></Link>
    <Link to="/cee-tools">Open CEE workspace <ArrowRight size={16}/></Link>
    <Link to="/about">About SmartPrep Axom <ArrowRight size={16}/></Link>
   </div>
   <div className="creator-credit-thanks">Creator credit: <b>Ronin</b> · SmartPrep Axom</div>
  </section>
 </main>
}
