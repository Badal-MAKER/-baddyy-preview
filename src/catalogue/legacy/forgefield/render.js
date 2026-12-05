export function createForgefieldRenderer(h, raw, css, script, photo) {
  return (section, ctx) => {
    const slug = section.props.forgePage || '';
    const el = (tag, cls, ...children) => h(tag, {class:cls}, ...children);
    const link = (path, label, cls, attrs={}) => h('a', {href:ctx.href('/'+path),class:cls,...attrs}, label);
    const button = (action, label, attrs={}) => h('button', {type:'button',class:'ff-btn','data-ff-action':action,...attrs}, label);
    const panel = (title, ...body) => el('section','ff-panel',h('h2',null,title),...body);
    const row = (...items) => el('div','ff-grid',...items);
    const input = (name,label,extra={}) => h('label',null,label,h('input',{name,required:true,...extra}));
    const number = (name,label) => input(name,label,{type:'number',min:'0.01',step:'any'});
    const families=[['pallet','Palletizing','Build stable pallet loads for dispatch.'],['depallet','Depalletizing','Feed cartons from inbound pallets.'],['pack','Case packing','Load products into shipping cases.']];
    const detail = families.find(([key])=>slug===key);
    const configure = (label='Configure',family='') => link('configure',label,'ff-btn',family ? {'data-ff-family':family} : {});
    const diagram = h('svg',{viewBox:'0 0 640 310',role:'img','aria-label':'Demonstration floor plan with conveyor, robot and pallet zone'},
      h('rect',{x:45,y:54,width:550,height:210,fill:'#111b2b',stroke:'#a5bad1','stroke-dasharray':'8 5'}),
      h('rect',{x:63,y:139,width:165,height:45,fill:'#193e9c',stroke:'#bac8df'}),
      h('circle',{cx:306,cy:157,r:56,fill:'#c54b00',stroke:'#ffb27a'}),
      h('rect',{x:417,y:114,width:136,height:86,fill:'#193e9c',stroke:'#bac8df'}),
      ...[[65,129,'INFEED'],[285,163,'ROBOT'],[420,103,'PALLET ZONE'],[45,293,'DEMO · NOT TO SCALE']].map(([x,y,label])=>h('text',{x,y,fill:'#fff','font-size':16},label)));
    const status = h('p',{'data-ff-status':'',role:'status'});
    const body = {
      '': () => row(panel('Systems',h('p',null,'Choose a family for your end-of-line operation.'),link('systems','Browse systems','ff-btn')),panel('Start with your line',h('p',null,'Enter the product, target rate and floor space to get a preliminary specification.'),configure('Configure your cell')),panel('Project planning',link('layout','Layout drawing'),link('requirements','Requirements checklist'))),
      systems: () => row(...families.map(([key,title,description])=>panel(title,h('img',{src:photo,alt:'Illustrative robotic handling cell',loading:'lazy'}),h('p',null,description),link(key,'View system','ff-btn')))),
      configure: () => h('form',{'data-ff-config':'',class:'ff-panel'},row(
        h('label',null,'Equipment family',h('select',{name:'family',required:true},h('option',{value:''},'Select family'),...families.map(([key,label])=>h('option',{value:key},label)))),
        number('rate','Throughput · cases/min'),number('length','Load length · mm'),number('width','Load width · mm'),number('height','Load height · mm'),number('weight','Load weight · kg'),number('palletLength','Pallet length · mm'),number('palletWidth','Pallet width · mm'),number('floorLength','Available floor length · m'),number('floorWidth','Available floor width · m')),
        h('div',{hidden:true,'data-ff-conflict':'',class:'ff-alert',role:'alert'},h('h2',null,'Configuration incompatible'),h('ul',{'data-ff-reasons':''}),link('request-quote','Ask an engineer','ff-btn',{'data-ff-consult':''})),
        h('button',{class:'ff-btn',type:'submit'},'Check configuration'),link('specification','View result','ff-receipt-link',{'data-ff-result':'',hidden:true})),
      specification: () => panel('Preliminary specification',h('pre',{'data-ff-spec':''}),h('p',null,'Demonstration only. Confirm layout, safety clearance and performance with an engineer.'),link('configure','Edit inputs'),link('layout','View drawing'),link('requirements','Check requirements'),button('spec','Save specification'),link('request-quote','Request quote','ff-btn',{'data-ff-quote':''})),
      layout: () => panel('Illustrative cell plan',diagram,h('p',null,'The diagram shows relative equipment positions. Access and safety distances require site validation.'),button('layout','Download demonstration drawing'),link('specification','Back to specification')),
      requirements: () => panel('Integration checklist',...['Floor and anchoring','Load samples and SKU list','Power and compressed air','Conveyor and controls handoff','Operator access and guarding','Service clearance'].map((label,index)=>h('label',{class:'ff-check'},h('input',{type:'checkbox','data-ff-check':String(index)}),label)),button('requirements','Save checklist'),link('specification','Back to specification')),
      resources: () => row(panel('Planning',link('layout','Demonstration drawing'),link('requirements','Integration checklist')),panel('Application guides',link('food-beverage','Food & beverage'),link('high-mix-palletizing','High-mix palletizing'),link('food-plant-case','Food plant application case'),link('distribution-case','Distribution center case'))),
      service: () => row(...['Installation','Commissioning','Operator training','Preventive maintenance'].map(label=>panel(label,h('p',null,'Include your system and site requirements in a service enquiry.'),link('request-quote','Request service','ff-btn',{'data-ff-service':label})))),
      'food-beverage':()=>row(panel('Food & beverage applications',h('p',null,'Plan case packing and palletizing around cleaning procedures, line integration and mixed SKUs.'),link('food-plant-case','View food plant case'),configure('Configure for this industry')),panel('Site readiness',link('requirements','Review integration requirements'))),
      'high-mix-palletizing':()=>row(panel('High-mix palletizing',h('p',null,'Validate carton sizes, SKU changeovers, pallet patterns and peak case rate before selecting a cell.'),link('pallet','View palletizing system'),configure('Configure palletizing','pallet')),panel('Layout options',link('layout','View illustrative cell plan'))),
      'food-plant-case':()=>row(panel('Demonstration · packaged food plant',h('p',null,'Infeed → carton inspection → robotic stacking → outbound pallets. Check space for changeovers and cleaning.'),link('food-beverage','Food & beverage automation'),configure('Configure a similar line','pallet')),panel('Related production task',link('high-mix-palletizing','High-mix palletizing'))),
      'distribution-case':()=>row(panel('Demonstration · distribution center',h('p',null,'Inbound mixed cartons are separated by size before pallet building. Review product weight, changeover time and outbound pallet patterns.'),link('high-mix-palletizing','High-mix palletizing'),configure('Configure a distribution line','pallet')),panel('Integration planning',link('requirements','Review requirements'))),
      'request-quote':()=>row(panel('Attached project',h('pre',{'data-ff-spec':''}),link('configure','Review or change parameters')),panel('Project contact',h('form',{'data-ff-request':'',method:'post'},
        input('company','Company',{autocomplete:'organization'}),input('contact','Contact name',{autocomplete:'name'}),input('email','Work email',{type:'email',autocomplete:'email'}),h('label',null,'Project notes',h('textarea',{name:'notes',maxlength:2000})),
        h('label',{class:'ff-check'},h('input',{name:'simulateFailure',type:'checkbox'}),'Simulate a failed submission'),
        h('p',null,'Demo submission uses a local receipt. No enquiry is sent to a supplier.'),h('div',{'data-ff-error':'',class:'ff-alert',hidden:true,role:'alert'},'Request could not be submitted. Your draft and attachment are still here. Clear the simulation checkbox and retry.'),h('button',{type:'submit',class:'ff-btn'},'Submit demo request'),button('draft','Save draft'),h('button',{type:'button',class:'ff-btn','data-ff-enquiry':''},'Switch to engineering enquiry')))),
      confirmation:()=>panel('Demo request status',h('pre',{'data-ff-receipt':''}),link('specification','View specification'),link('request-quote','Back to request')),
    };
    const title = ctx.h1Used ? 'h2':'h1';
    ctx.h1Used=true;
    const content = detail ? row(panel('System application',h('p',null,detail[2]),configure('Configure this system',detail[0])),panel('Inputs and constraints',h('p',null,'Check carton dimensions, load mass, rate, pallet size and floor clearance.'),link('layout','View layout'),link('requirements','View checklist'))) : (body[slug]||body[''])();
    return h('section',{class:'forgefield','data-forgefield':'','data-ff-page':slug,'data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,
      el('header','ff-header',link('','◢ FORGEFIELD','ff-brand'),h('nav',{'aria-label':'Forgefield navigation'},...['systems','configure','resources','service'].map(key=>link(key,key[0].toUpperCase()+key.slice(1),null,{'aria-current':key===slug?'page':undefined}))),link('request-quote','Request quote','ff-btn')),
      el('div','ff-hero',photo?h('img',{src:photo,alt:'Demonstration robotic palletizing cell in a production facility'}):null,
        el('div','ff-heading',el('p','ff-kicker','INDUSTRIAL AUTOMATION / DEMONSTRATION'),h(title,ctx.field(section,'heading'),ctx.text(section,'heading',section.props.heading)),h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',section.props.subheading)))),
      el('div','ff-content',content,status,link('confirmation','View demo receipt','ff-receipt-link',{'data-ff-confirm':'',hidden:true})),
      el('footer','ff-footer',link('food-beverage','Industries'),link('high-mix-palletizing','Production tasks'),link('food-plant-case','Application case'),link('resources','Resources')),
      script?h('script',null,raw(script)):null);
  };
}
