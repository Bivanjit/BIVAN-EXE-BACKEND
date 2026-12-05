import {ArrowRight,BookOpen,ChartNoAxesCombined,Compass,GraduationCap,Lightbulb,ShieldCheck,Sparkles,Target} from "lucide-react";
import {Link} from "react-router-dom";
import "./developer-story.css";

export default function DeveloperStory(){
 const values=[
  {icon:BookOpen,title:"Learn with direction",copy:"SmartPrep Axom brings Assam CEE-focused study resources into one place, so students can spend less time searching and more time learning."},
  {icon:Target,title:"Practise with purpose",copy:"Chapter-wise practice, previous-year questions, mock tests and exam insights help aspirants build a steady preparation routine."},
  {icon:ChartNoAxesCombined,title:"Plan with better context",copy:"Rank references, college information, chapter trends and preparation tools help students make more informed decisions along the way."}
 ];
 const features=[
  {icon:BookOpen,title:"Study resources",copy:"Explore CEE guides, syllabus information, previous-year questions and subject-wise preparation material.",tag:"LEARN"},
  {icon:Target,title:"Practice & tests",copy:"Build consistency through chapter practice, question sets and mock-test preparation.",tag:"PRACTISE"},
  {icon:ChartNoAxesCombined,title:"CEE intelligence",copy:"Use chapter trends, difficulty insights and rank references as planning support—not guaranteed outcomes.",tag:"UNDERSTAND"},
  {icon:Compass,title:"Admission planning",copy:"Explore college and branch references, admission guidance and tools for mapping your next steps.",tag:"PLAN"}
 ];
 return <main className="dev-story-page">
  <section className="dev-story-hero"><div className="dev-story-orb orb-one"/><div className="dev-story-orb orb-two"/>
   <div className="dev-story-kicker"><Sparkles size={15}/> THE CREATOR BEHIND SMARTPREP AXOM</div>
   <h1>Meet <span>Ronin.</span><br/>The creator behind<br/>your CEE workspace.</h1>
   <p className="dev-story-lead">Ronin is the creator credit behind SmartPrep Axom—a focused learning platform built to make Assam CEE preparation more organised, accessible and easier to navigate.</p>
   <div className="dev-story-anon dev-story-founder"><Sparkles size={21}/><div className="dev-story-founder-copy"><p><b>RONIN</b><br/>Creator of SmartPrep Axom</p><p>Building a more structured preparation experience for Assam CEE aspirants.</p></div></div>
   <div className="dev-story-scroll">Explore the platform <span>↓</span></div>
  </section>
  <section className="dev-story-section"><div className="dev-story-section-head"><span>01 · THE IDEA</span><h2>One place for a clearer preparation journey.</h2><p>SmartPrep Axom is designed around the needs of Assam CEE aspirants. It brings study resources, practice, exam insights and admission-planning references together in a single experience—so students can move from understanding the exam to preparing for it with more clarity.</p></div>
   <div className="dev-story-cards">{values.map((v,i)=><article className="dev-story-card" key={v.title}><div className={"dev-story-card-icon icon-"+i}><v.icon size={22}/></div><span>0{i+1}</span><h3>{v.title}</h3><p>{v.copy}</p></article>)}</div>
   <div className="dev-story-quote"><span>THE PLATFORM'S PURPOSE</span><p>“Make preparation more structured, useful and approachable—one step at a time.”</p><Lightbulb size={20}/></div>
  </section>
  <section className="dev-story-section dev-story-build"><div><span className="dev-story-label">02 · WHAT'S INSIDE</span><h2>More than a question bank.</h2><p>SmartPrep Axom connects the important parts of a CEE preparation journey: learning the syllabus, practising relevant questions, understanding exam patterns and exploring admission information.</p><p>Whether a student is starting with the basics or refining a final revision plan, the goal is to make the next useful step easier to find.</p></div><div className="dev-story-sticker"><GraduationCap size={35}/><b>Built for the Assam CEE journey.</b><span>Learn · Practise · Understand · Plan</span></div></section>
  <section className="dev-story-section"><div className="dev-story-section-head"><span>03 · EXPLORE SMARTPREP AXOM</span><h2>Tools and resources for every stage.</h2><p>Explore the platform by what you need to do next.</p></div>
   <div className="dev-story-cards dev-story-feature-grid">{features.map((f,i)=><article className="dev-story-card" key={f.title}><div className={"dev-story-card-icon icon-"+(i%3)}><f.icon size={22}/></div><span>{f.tag}</span><h3>{f.title}</h3><p>{f.copy}</p></article>)}</div>
  </section>
  <section className="dev-story-section dev-story-work"><div className="dev-story-work-copy"><span>04 · THE APPROACH</span><h2>Useful first. Clear about what it can do.</h2><p>SmartPrep Axom aims to keep essential public preparation resources straightforward to access, while bringing more structured practice and planning tools into the wider platform.</p><p>Rank estimates, historical cutoffs and admission references are guidance tools. They are not official predictions or guarantees. Students should always verify dates, eligibility, seat matrices and counselling information through the relevant official notices.</p></div><div className="dev-story-work-stats"><div><b><ShieldCheck size={18}/></b><span>Independent educational platform</span></div><div><b><BookOpen size={18}/></b><span>Resources focused on Assam CEE</span></div><div><b><Sparkles size={18}/></b><span>Designed to keep improving</span></div></div></section>
  <section className="dev-story-section dev-story-promise"><span>05 · A NOTE FROM THE CREATOR</span><h2>Keep learning. Keep moving forward.</h2><p>SmartPrep Axom is built for students working towards their next opportunity. The platform will continue to evolve with better resources, clearer tools and thoughtful improvements shaped by the needs of its learners.</p><div className="dev-story-thanks">Created by <b>Ronin</b> for Assam CEE aspirants. Prepare smarter, stay consistent and take the next step with confidence. 💙</div><div className="dev-story-actions"><Link to="/assam-cee-2027">Explore the CEE guide <ArrowRight size={16}/></Link><Link to="/cee-tools">Open CEE workspace <ArrowRight size={16}/></Link><Link to="/about">About SmartPrep Axom <ArrowRight size={16}/></Link></div></section>
 </main>
}
