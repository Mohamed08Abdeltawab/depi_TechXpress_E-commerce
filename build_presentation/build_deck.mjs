import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { Presentation, PresentationFile } from '@oai/artifact-tool';

const workspaceDir = 'D:/Projects/academic/depi_TechXpress_E-commerce';
const skillDir = 'C:/Users/ma705/.codex/plugins/cache/openai-primary-runtime/presentations/26.1130.10127/skills/presentations';
const buildDir = path.join(workspaceDir, 'build_presentation');
const outDir = path.join(workspaceDir, 'output_presentation');
const draftPath = path.join(buildDir, 'techxpress_ar_draft.pptx');
const finalPath = path.join(outDir, 'TechXpress_عرض_المشروع_بالعربية.pptx');
const fontFamily = 'Arial';

const C = { navy:'#0B0F19', navy2:'#111827', indigo:'#4F46E5', cyan:'#06B6D4', slate:'#475569', muted:'#64748B', light:'#F8FAFC', line:'#E2E8F0', white:'#FFFFFF', green:'#10B981' };
const P = { left:72, top:56, width:1136, height:608 };

function addText(slide, text, x, y, w, h, style={}, name='Text') {
  const s = slide.shapes.add({ geometry:'textbox', name, position:{left:x, top:y, width:w, height:h}, fill:'none', line:{style:'solid', fill:'none', width:0} });
  s.text = text;
  s.text.style = { fontFamily, fontSize: style.fontSize || '18pt', color: style.color || C.navy, bold: !!style.bold, italic: !!style.italic, align: style.align || 'left', verticalAlign: style.verticalAlign || 'middle' };
  return s;
}
function addRect(slide, x, y, w, h, fill, radius='rounded-xl', lineFill='none') {
  return slide.shapes.add({ geometry:'roundRect', position:{left:x, top:y, width:w, height:h}, fill, line:{style:'solid', fill:lineFill, width: lineFill==='none'?0:1}, borderRadius:radius });
}
function addLine(slide, x, y, w, color=C.line, width=2) {
  return slide.shapes.add({ geometry:'line', position:{left:x, top:y, width:w, height:0}, line:{style:'solid', fill:color, width} });
}
function addFooter(slide, n) { addText(slide, `TechXpress  |  ${n}`, 72, 685, 1136, 18, {fontSize:'9pt', color:C.muted, align:'right'}, 'Footer'); }
function addTitle(slide, kicker, title, subtitle) {
  addText(slide, kicker, 72, 38, 1136, 24, {fontSize:'11pt', color:C.indigo, bold:true, align:'right'}, 'Kicker');
  addText(slide, title, 72, 70, 1136, 54, {fontSize:'29pt', color:C.navy, bold:true, align:'right'}, 'Title');
  if (subtitle) addText(slide, subtitle, 72, 126, 1136, 34, {fontSize:'15pt', color:C.muted, align:'right'}, 'Subtitle');
}
function bullet(slide, text, x, y, w, color=C.navy, accent=C.cyan) {
  addRect(slide, x, y+8, 10, 10, accent, 'rounded-full');
  addText(slide, text, x+24, y, w-24, 40, {fontSize:'16pt', color, align:'right'}, 'Bullet');
}
function card(slide, x, y, w, h, heading, body, accent=C.indigo) {
  addRect(slide, x, y, w, h, C.white, 'rounded-2xl', C.line);
  addRect(slide, x+20, y+20, 12, 44, accent, 'rounded-full');
  addText(slide, heading, x+52, y+18, w-72, 34, {fontSize:'17pt', color:C.navy, bold:true, align:'right'}, 'Panel heading');
  addText(slide, body, x+24, y+66, w-48, h-82, {fontSize:'13.5pt', color:C.slate, align:'right'}, 'Body');
}

async function writeBlob(file, blob) { await fs.writeFile(file, new Uint8Array(await blob.arrayBuffer())); }

const presentation = Presentation.create({ slideSize:{width:1280, height:720} });

// 1 Cover
{
  const s = presentation.slides.add(); s.background.fill = C.navy;
  addRect(s, 760, 0, 520, 720, C.indigo, 'rounded-none');
  addRect(s, 845, 80, 320, 320, C.cyan, 'rounded-full');
  addRect(s, 930, 165, 150, 150, C.navy, 'rounded-full');
  addText(s, 'TECHXPRESS', 72, 76, 520, 34, {fontSize:'16pt', color:C.cyan, bold:true, align:'right'}, 'Brand');
  addText(s, 'منصة إلكترونية\nلبيع الأجهزة والإكسسوارات', 72, 150, 640, 150, {fontSize:'35pt', color:C.white, bold:true, align:'right'}, 'Title');
  addText(s, 'عرض المشروع', 72, 320, 640, 36, {fontSize:'20pt', color:'#CBD5E1', align:'right'}, 'Subtitle');
  addText(s, 'أعضاء الفريق', 820, 470, 365, 34, {fontSize:'18pt', color:C.white, bold:true, align:'right'}, 'Team heading');
  ['1. اسم العضو الأول','2. اسم العضو الثاني','3. اسم العضو الثالث','4. اسم العضو الرابع','5. اسم العضو الخامس'].forEach((t,i)=>addText(s,t,820,512+i*30,365,24,{fontSize:'14pt',color:'#E2E8F0',align:'right'},'Team member'));
  addText(s, 'استبدل الخانات بأسماء أعضاء الفريق الخمسة', 72, 632, 650, 22, {fontSize:'10pt', color:'#94A3B8', italic:true, align:'right'}, 'Note');
  s.speakerNotes.text = 'مقدمة: TechXpress مشروع متجر إلكترونيات يركز على تبسيط رحلة شراء الأجهزة من البحث وحتى متابعة الطلب.';
}

// 2 Problem
{
  const s = presentation.slides.add(); s.background.fill = C.light; addTitle(s,'المشكلة','شراء الإلكترونيات ما زال يستهلك وقتًا ويزيد الحيرة','العميل يحتاج إلى معلومات موثوقة وقرار واضح قبل الدفع');
  card(s, 72, 218, 330, 270, 'صعوبة المقارنة', 'تعدد المواصفات والأسعار يجعل مقارنة الأجهزة بين أكثر من متجر أمرًا مرهقًا.', C.indigo);
  card(s, 439, 218, 330, 270, 'ضعف الثقة', 'العميل يريد ضمان الأصالة، حالة المخزون، وسياسة استرجاع واضحة قبل إتمام الطلب.', C.cyan);
  card(s, 806, 218, 330, 270, 'رحلة شراء متقطعة', 'البحث والسلة والدفع وتتبع الطلب غالبًا موزعة بين خطوات وأدوات مختلفة.', C.green);
  addText(s, 'النتيجة: وقت أطول لاتخاذ القرار وتجربة أقل وضوحًا للعميل', 72, 548, 1064, 42, {fontSize:'21pt', color:C.navy, bold:true, align:'right'}, 'Takeaway'); addFooter(s,2);
}

// 3 Solution
{
  const s = presentation.slides.add(); s.background.fill = C.white; addTitle(s,'الحل','TechXpress يجمع رحلة شراء الإلكترونيات في تجربة واحدة','من اكتشاف المنتج إلى تأكيد الطلب والمتابعة');
  addRect(s, 72, 220, 1136, 150, C.navy2, 'rounded-2xl');
  const steps=[['1','اكتشف','تصفح وتصنيف وبحث'],['2','قارن','مواصفات وأسعار واضحة'],['3','اختر','توصية حسب الاستخدام'],['4','اطلب','دفع وتتبع من مكان واحد']];
  steps.forEach((v,i)=>{ const x=112+i*270; addRect(s,x,252,44,44,i===3?C.cyan:C.indigo,'rounded-full'); addText(s,v[0],x,252,44,44,{fontSize:'17pt',color:C.white,bold:true,align:'center'},'Step'); addText(s,v[1],x+58,248,180,28,{fontSize:'17pt',color:C.white,bold:true,align:'right'},'Step heading'); addText(s,v[2],x+58,282,190,26,{fontSize:'12pt',color:'#CBD5E1',align:'right'},'Step body'); if(i<3) addLine(s,x+228,274,28,C.cyan,2); });
  bullet(s,'واجهة عربية وإنجليزية لتناسب المستخدمين',72,430,500,C.navy,C.cyan);
  bullet(s,'خدمات مترابطة للمنتجات والسلة والطلبات والحساب',72,480,570,C.navy,C.indigo);
  bullet(s,'تجربة قابلة للتوسع من العميل إلى لوحة الإدارة',72,530,570,C.navy,C.green);
  addFooter(s,3);
}

// 4 Features
{
  const s = presentation.slides.add(); s.background.fill = C.light; addTitle(s,'المميزات','مميزات تساعد العميل وتمنح الإدارة تحكمًا أفضل','كل ميزة مرتبطة بمرحلة واضحة في دورة الشراء');
  card(s, 72, 218, 520, 150, 'البحث والتصفية', 'بحث بالكلمة، تصنيف حسب الفئة والعلامة والسعر والتوفر.', C.indigo);
  card(s, 688, 218, 520, 150, 'المقارنة والتوصيات', 'مقارنة حتى أربعة أجهزة واقتراح الجهاز المناسب للاستخدام والميزانية.', C.cyan);
  card(s, 72, 400, 520, 150, 'سلة وطلب مرنان', 'سلة محدثة، دفع عند الاستلام أو دفع إلكتروني، وتأكيد فوري للطلب.', C.green);
  card(s, 688, 400, 520, 150, 'إدارة متكاملة', 'لوحة لمتابعة المنتجات والمخزون والطلبات والعملاء والسجلات المالية.', C.indigo);
  addFooter(s,4);
}

// 5 Architecture
{
  const s = presentation.slides.add(); s.background.fill = C.white; addTitle(s,'كيف يعمل المشروع','واجهة حديثة متصلة بخدمات خلفية وقاعدة بيانات','التقسيم يجعل التطوير والصيانة وإضافة المزايا أسهل');
  const cols=[['المستخدم','React + TypeScript\nReact Router\nواجهة عربية/إنجليزية',C.indigo],['الخدمات','ASP.NET Core Web API\nمصادقة JWT\nطلبات ومدفوعات ومخزون',C.cyan],['البيانات','SQL Server + EF Core\nمنتجات وفئات\nعملاء وطلبات',C.green]];
  cols.forEach((c,i)=>{ const x=96+i*390; addRect(s,x,250,300,220,C.navy2,'rounded-2xl'); addRect(s,x+24,276,52,8,c[2],'rounded-full'); addText(s,c[0],x+24,310,252,38,{fontSize:'20pt',color:C.white,bold:true,align:'right'},'Architecture heading'); addText(s,c[1],x+24,360,252,90,{fontSize:'15pt',color:'#CBD5E1',align:'right'},'Architecture body'); if(i<2) addText(s,'←',x+322,320,54,46,{fontSize:'28pt',color:c[2],bold:true,align:'center'},'Connector'); });
  addText(s,'النتيجة التقنية: بنية واضحة تدعم النمو وإضافة تكاملات جديدة مستقبلًا', 72, 548, 1136, 38, {fontSize:'20pt',color:C.navy,bold:true,align:'right'},'Takeaway'); addFooter(s,5);
}

// 6 Impact
{
  const s = presentation.slides.add(); s.background.fill = C.navy; addText(s,'القيمة المتوقعة',72,60,1136,26,{fontSize:'12pt',color:C.cyan,bold:true,align:'right'},'Kicker'); addText(s,'المشروع يحول التسوق من بحث مشتت إلى قرار واضح',72,104,1136,58,{fontSize:'30pt',color:C.white,bold:true,align:'right'},'Title');
  addText(s,'أثر TechXpress يظهر في ثلاث نقاط رئيسية',72,176,1136,30,{fontSize:'16pt',color:'#CBD5E1',align:'right'},'Subtitle');
  const impacts=[['وضوح أكبر','المواصفات والمقارنة والتوصيات تساعد العميل على اختيار مناسب.'],['ثقة أعلى','الضمان، المخزون، الدفع، وتتبع الطلب تظهر داخل رحلة واحدة.'],['تشغيل أفضل','لوحة الإدارة تربط المنتجات والمخزون والطلبات في مكان واحد.']];
  impacts.forEach((v,i)=>{const x=72+i*365; addRect(s,x,270,330,210,'#172033','rounded-2xl'); addText(s,`0${i+1}`,x+26,294,70,42,{fontSize:'24pt',color:i===1?C.cyan:C.indigo,bold:true,align:'left'},'Number'); addText(s,v[0],x+26,352,278,34,{fontSize:'20pt',color:C.white,bold:true,align:'right'},'Impact heading'); addText(s,v[1],x+26,402,278,54,{fontSize:'14pt',color:'#CBD5E1',align:'right'},'Impact body');});
  addText(s,'شكرًا لكم',72,574,1136,46,{fontSize:'25pt',color:C.white,bold:true,align:'center'},'Closing'); addFooter(s,6);
}

await fs.mkdir(buildDir,{recursive:true}); await fs.mkdir(outDir,{recursive:true});
for (const [i, slide] of presentation.slides.items.entries()) await writeBlob(path.join(buildDir,`slide-${String(i+1).padStart(2,'0')}.png`), await presentation.export({slide,format:'png',scale:1}));
await (await PresentationFile.exportPptx(presentation)).save(draftPath);

const { finalizePresentation } = await import(pathToFileURL(path.join(skillDir,'container_tools/artifact_tool_utils.mjs')).href);
const stagingDir = path.join(workspaceDir,'.codex-finalizer'); await fs.mkdir(stagingDir,{recursive:true});
const result = await finalizePresentation({
  workspaceDir, candidatePath:draftPath, finalPath, pythonExecutable:'C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt/dependencies/python/python.exe',
  integrityValidatorPath:path.join(skillDir,'container_tools/inspect_presentation_package_integrity.py'),
  layoutValidatorPath:path.join(skillDir,'container_tools/inspect_presentation_layout_geometry.py'),
  layoutArgs:['--expected-slide-size-emu','12192000,6858000','--validate-bullet-geometry','--cover-role','cover'],
  requestedContentSlideCount:5, requiredNativeTableOwnerSlides:[], requiredNativeChartOwnerSlides:[],
  fontPolicy:{basis:'design',families:[fontFamily]}, verifyArtifactToolImport:true,
  receiptPath:path.join(stagingDir,'TechXpress_validation.json')
});
console.log(JSON.stringify({finalPath,result},null,2));
