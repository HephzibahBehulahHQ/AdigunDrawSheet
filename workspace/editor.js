const $ = id => document.getElementById(id);
const make = (tag, content) => {const el=document.createElement(tag);if(content!==undefined)el.textContent=content;return el;};
const button = (label, action, icon) => {const el=make('button',icon||label);el.type='button';el.title=label;el.setAttribute('aria-label',label);if(action)el.onclick=action;return el;};
const svg = (tag, attrs) => {const el=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));return el;};
const general=['Rectangle','Rounded Rectangle','Text','Textbox','Ellipse','Square','Circle','Process','Diamond','Parallelogram','Hexagon','Triangle','Cylinder','Cloud','Document','Internal Storage','Cube','Step','Trapezoid','Tape','Note','Card','Callout','Wedge Callout','Actor','Or','And','Data Storage','Container','Vertical Container','Horizontal Container','List','List Item'];
const generalConnectors={
 Curve:{width:50,height:50,path:'M4 60C156 60 4 4 156 4',head:'M155 3L137 0L141 3L137 10Z'},
 'Bidirectional Arrow':{width:100,height:100,flex:true,heads:2},
 Arrow:{width:50,height:50,flex:true,heads:1},
 'Dashed Line':{width:50,height:50,path:'M4 61L156 3',pattern:'Dashed'},
 'Dotted Line':{width:50,height:50,path:'M4 61L156 3',pattern:'Dotted'},
 Line:{width:50,height:50,path:'M4 61L156 3'},
 'Bidirectional Connector':{width:50,height:50,path:'M8 59L148 5',head:'M155 2L135 5L140 8L143 14Z M4 62L25 59L20 55L17 50Z'},
 'Directional Connector':{width:50,height:50,path:'M4 61L148 5',head:'M155 2L135 5L140 8L143 14Z'},
 'Link Connector':{width:100,height:12,path:'M0 21.333333333333332H160M0 42.666666666666664H160'},
 'Connector with Label':{width:100,height:24,path:'M4 32H55M105 32H149',head:'M156 32L139 22L144 32L139 42Z',caption:'Label'},
 'Connector with Labels':{width:160,height:40,path:'M4 32H55M105 32H149',head:'M156 32L139 22L144 32L139 42Z',caption:'Label\nSource\nTarget'},
 'Connector with Symbol':{width:100,height:24,path:'M4 32H61M99 32H149 M61 21H99V43H61Z M61 21L80 35L99 21',head:'M156 32L139 22L144 32L139 42Z'},
};
// Draw.io v31.4.2 Sidebar-SAP.js connector styles.
const sapConnectors=new Map([
 ["SAP Connector: Direct, One-directional",{"name":"Direct, One-directional","width":120,"height":0,"color":"#475e75","weight":1.5,"dash":null,"from":false,"to":true,"routing":"Straight","type":"Directional Arrow"}],
 ["SAP Connector: Direct, Bi-directional",{"name":"Direct, Bi-directional","width":120,"height":0,"color":"#475E75","weight":1.5,"dash":null,"from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Indirect, One-directional",{"name":"Indirect, One-directional","width":120,"height":0,"color":"#475e75","weight":1.5,"dash":"4.5 4.5","from":false,"to":true,"routing":"Entity-Relation","type":"Directional Arrow"}],
 ["SAP Connector: Indirect, Bi-directional",{"name":"Indirect, Bi-directional","width":120,"height":0,"color":"#475e75","weight":1.5,"dash":"4.5 4.5","from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Optional, One-directional",{"name":"Optional, One-directional","width":120,"height":0,"color":"#475E75","weight":1.5,"dash":"1.5 6","from":false,"to":true,"routing":"Entity-Relation","type":"Directional Arrow"}],
 ["SAP Connector: Optional, Bi-directional",{"name":"Optional, Bi-directional","width":120,"height":0,"color":"#475e75","weight":1.5,"dash":"1.5 6","from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Direct, Elbow",{"name":"Direct, Elbow","width":120,"height":20,"color":"#475E75","weight":1.5,"dash":null,"from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Optional, Elbow",{"name":"Optional, Elbow","width":120,"height":20,"color":"#475E75","weight":1.5,"dash":"1.5 6","from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Indirect, Elbow",{"name":"Indirect, Elbow","width":120,"height":20,"color":"#475E75","weight":1.5,"dash":"4.5 4.5","from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Plain, Direct",{"name":"Plain, Direct","width":120,"height":0,"color":"#475e75","weight":1.5,"dash":null,"from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Plain, Indirect",{"name":"Plain, Indirect","width":120,"height":0,"color":"#475e75","weight":1.5,"dash":"4.5 4.5","from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Plain Optional",{"name":"Plain Optional","width":120,"height":0,"color":"#475E75","weight":1.5,"dash":"1.5 6","from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Default, Firewall",{"name":"Default, Firewall","width":120,"height":0,"color":"#475E75","weight":3,"dash":null,"from":false,"to":false,"routing":"Straight","type":"Line"}],
 ["SAP Connector: Error variant 1",{"name":"Error","width":120,"height":0,"color":"#d20a0a","weight":1.5,"dash":null,"from":false,"to":true,"routing":"Straight","type":"Directional Arrow"}],
 ["SAP Connector: Error variant 2",{"name":"Error","width":120,"height":0,"color":"#d20a0a","weight":1.5,"dash":null,"from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Error variant 3",{"name":"Error","width":120,"height":0,"color":"#d20a0a","weight":1.5,"dash":null,"from":false,"to":false,"routing":"Straight","type":"Line"}],
 ["SAP Connector: Error variant 4",{"name":"Error","width":120,"height":20,"color":"#d20a0a","weight":1.5,"dash":null,"from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Error, Dashed variant 1",{"name":"Error, Dashed","width":120,"height":0,"color":"#d20a0a","weight":1.5,"dash":"4.5 4.5","from":false,"to":true,"routing":"Entity-Relation","type":"Directional Arrow"}],
 ["SAP Connector: Error, Dashed variant 2",{"name":"Error, Dashed","width":120,"height":0,"color":"#d20a0a","weight":1.5,"dash":"4.5 4.5","from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Error, Dashed variant 3",{"name":"Error, Dashed","width":120,"height":0,"color":"#d20a0a","weight":1.5,"dash":"4.5 4.5","from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Error, Dashed variant 4",{"name":"Error, Dashed","width":120,"height":20,"color":"#d20a0a","weight":1.5,"dash":"4.5 4.5","from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Error, Dotted variant 1",{"name":"Error, Dotted","width":120,"height":0,"color":"#d20a0a","weight":1.5,"dash":"1.5 6","from":false,"to":true,"routing":"Entity-Relation","type":"Directional Arrow"}],
 ["SAP Connector: Error, Dotted variant 2",{"name":"Error, Dotted","width":120,"height":0,"color":"#d20a0a","weight":1.5,"dash":"1.5 6","from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Error, Dotted variant 3",{"name":"Error, Dotted","width":120,"height":0,"color":"#d20a0a","weight":1.5,"dash":"1.5 6","from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Error, Dotted variant 4",{"name":"Error, Dotted","width":120,"height":20,"color":"#d20a0a","weight":1.5,"dash":"1.5 6","from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Warning variant 1",{"name":"Warning","width":120,"height":0,"color":"#c35500","weight":1.5,"dash":null,"from":false,"to":true,"routing":"Straight","type":"Directional Arrow"}],
 ["SAP Connector: Warning variant 2",{"name":"Warning","width":120,"height":0,"color":"#c35500","weight":1.5,"dash":null,"from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Warning variant 3",{"name":"Warning","width":120,"height":0,"color":"#c35500","weight":1.5,"dash":null,"from":false,"to":false,"routing":"Straight","type":"Line"}],
 ["SAP Connector: Warning variant 4",{"name":"Warning","width":120,"height":20,"color":"#c35500","weight":1.5,"dash":null,"from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Warning, Dashed variant 1",{"name":"Warning, Dashed","width":120,"height":0,"color":"#c35500","weight":1.5,"dash":"4.5 4.5","from":false,"to":true,"routing":"Entity-Relation","type":"Directional Arrow"}],
 ["SAP Connector: Warning, Dashed variant 2",{"name":"Warning, Dashed","width":120,"height":0,"color":"#c35500","weight":1.5,"dash":"4.5 4.5","from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Warning, Dashed variant 3",{"name":"Warning, Dashed","width":120,"height":0,"color":"#c35500","weight":1.5,"dash":"4.5 4.5","from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Warning, Dashed variant 4",{"name":"Warning, Dashed","width":120,"height":20,"color":"#c35500","weight":1.5,"dash":"4.5 4.5","from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Warning, Dotted variant 1",{"name":"Warning, Dotted","width":120,"height":0,"color":"#c35500","weight":1.5,"dash":"1.5 6","from":false,"to":true,"routing":"Entity-Relation","type":"Directional Arrow"}],
 ["SAP Connector: Warning, Dotted variant 2",{"name":"Warning, Dotted","width":120,"height":0,"color":"#c35500","weight":1.5,"dash":"1.5 6","from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Warning, Dotted variant 3",{"name":"Warning, Dotted","width":120,"height":0,"color":"#c35500","weight":1.5,"dash":"1.5 6","from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Warning, Dotted variant 4",{"name":"Warning, Dotted","width":120,"height":20,"color":"#c35500","weight":1.5,"dash":"1.5 6","from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Success variant 1",{"name":"Success","width":120,"height":0,"color":"#188918","weight":1.5,"dash":null,"from":false,"to":true,"routing":"Straight","type":"Directional Arrow"}],
 ["SAP Connector: Success variant 2",{"name":"Success","width":120,"height":0,"color":"#188918","weight":1.5,"dash":null,"from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Success variant 3",{"name":"Success","width":120,"height":0,"color":"#188918","weight":1.5,"dash":null,"from":false,"to":false,"routing":"Straight","type":"Line"}],
 ["SAP Connector: Success variant 4",{"name":"Success","width":120,"height":20,"color":"#188918","weight":1.5,"dash":null,"from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Success, Dashed variant 1",{"name":"Success, Dashed","width":120,"height":0,"color":"#188918","weight":1.5,"dash":"4.5 4.5","from":false,"to":true,"routing":"Entity-Relation","type":"Directional Arrow"}],
 ["SAP Connector: Success, Dashed variant 2",{"name":"Success, Dashed","width":120,"height":0,"color":"#188918","weight":1.5,"dash":"4.5 4.5","from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Success, Dashed variant 3",{"name":"Success, Dashed","width":120,"height":0,"color":"#188918","weight":1.5,"dash":"4.5 4.5","from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Success, Dashed variant 4",{"name":"Success, Dashed","width":120,"height":20,"color":"#188918","weight":1.5,"dash":"4.5 4.5","from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Success, Dotted variant 1",{"name":"Success, Dotted","width":120,"height":0,"color":"#188918","weight":1.5,"dash":"1.5 6","from":false,"to":true,"routing":"Entity-Relation","type":"Directional Arrow"}],
 ["SAP Connector: Success, Dotted variant 2",{"name":"Success, Dotted","width":120,"height":0,"color":"#188918","weight":1.5,"dash":"1.5 6","from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Success, Dotted variant 3",{"name":"Success, Dotted","width":120,"height":0,"color":"#188918","weight":1.5,"dash":"1.5 6","from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Success, Dotted variant 4",{"name":"Success, Dotted","width":120,"height":20,"color":"#188918","weight":1.5,"dash":"1.5 6","from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Accent 3 variant 1",{"name":"Accent 3","width":120,"height":0,"color":"#CB00DC","weight":1.5,"dash":null,"from":false,"to":true,"routing":"Straight","type":"Directional Arrow"}],
 ["SAP Connector: Accent 3 variant 2",{"name":"Accent 3","width":120,"height":0,"color":"#CB00DC","weight":1.5,"dash":null,"from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Accent 3 variant 3",{"name":"Accent 3","width":120,"height":0,"color":"#CB00DC","weight":1.5,"dash":null,"from":false,"to":false,"routing":"Straight","type":"Line"}],
 ["SAP Connector: Accent 3 variant 4",{"name":"Accent 3","width":120,"height":20,"color":"#CB00DC","weight":1.5,"dash":null,"from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Accent 3, Dashed variant 1",{"name":"Accent 3, Dashed","width":120,"height":0,"color":"#CB00DC","weight":1.5,"dash":"4.5 4.5","from":false,"to":true,"routing":"Entity-Relation","type":"Directional Arrow"}],
 ["SAP Connector: Accent 3, Dashed variant 2",{"name":"Accent 3, Dashed","width":120,"height":0,"color":"#CB00DC","weight":1.5,"dash":"4.5 4.5","from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Accent 3, Dashed variant 3",{"name":"Accent 3, Dashed","width":120,"height":0,"color":"#CB00DC","weight":1.5,"dash":"4.5 4.5","from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Accent 3, Dashed variant 4",{"name":"Accent 3, Dashed","width":120,"height":20,"color":"#CB00DC","weight":1.5,"dash":"4.5 4.5","from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Accent 3, Dotted variant 1",{"name":"Accent 3, Dotted","width":120,"height":0,"color":"#CB00DC","weight":1.5,"dash":"1.5 6","from":false,"to":true,"routing":"Entity-Relation","type":"Directional Arrow"}],
 ["SAP Connector: Accent 3, Dotted variant 2",{"name":"Accent 3, Dotted","width":120,"height":0,"color":"#CB00DC","weight":1.5,"dash":"1.5 6","from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Accent 3, Dotted variant 3",{"name":"Accent 3, Dotted","width":120,"height":0,"color":"#CB00DC","weight":1.5,"dash":"1.5 6","from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Accent 3, Dotted variant 4",{"name":"Accent 3, Dotted","width":120,"height":20,"color":"#CB00DC","weight":1.5,"dash":"1.5 6","from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Accent 2 variant 1",{"name":"Accent 2","width":120,"height":0,"color":"#5D36FF","weight":1.5,"dash":null,"from":false,"to":true,"routing":"Straight","type":"Directional Arrow"}],
 ["SAP Connector: Accent 2 variant 2",{"name":"Accent 2","width":120,"height":0,"color":"#5D36FF","weight":1.5,"dash":null,"from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Accent 2 variant 3",{"name":"Accent 2","width":120,"height":0,"color":"#5D36FF","weight":1.5,"dash":null,"from":false,"to":false,"routing":"Straight","type":"Line"}],
 ["SAP Connector: Accent 2 variant 4",{"name":"Accent 2","width":120,"height":20,"color":"#5D36FF","weight":1.5,"dash":null,"from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Accent 2, Dashed variant 1",{"name":"Accent 2, Dashed","width":120,"height":0,"color":"#5D36FF","weight":1.5,"dash":"4.5 4.5","from":false,"to":true,"routing":"Entity-Relation","type":"Directional Arrow"}],
 ["SAP Connector: Accent 2, Dashed variant 2",{"name":"Accent 2, Dashed","width":120,"height":0,"color":"#5D36FF","weight":1.5,"dash":"4.5 4.5","from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Accent 2, Dashed variant 3",{"name":"Accent 2, Dashed","width":120,"height":0,"color":"#5D36FF","weight":1.5,"dash":"4.5 4.5","from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Accent 2, Dashed variant 4",{"name":"Accent 2, Dashed","width":120,"height":20,"color":"#5D36FF","weight":1.5,"dash":"4.5 4.5","from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Accent 2, Dotted variant 1",{"name":"Accent 2, Dotted","width":120,"height":0,"color":"#5D36FF","weight":1.5,"dash":"1.5 6","from":false,"to":true,"routing":"Entity-Relation","type":"Directional Arrow"}],
 ["SAP Connector: Accent 2, Dotted variant 2",{"name":"Accent 2, Dotted","width":120,"height":0,"color":"#5D36FF","weight":1.5,"dash":"1.5 6","from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Accent 2, Dotted variant 3",{"name":"Accent 2, Dotted","width":120,"height":0,"color":"#5D36FF","weight":1.5,"dash":"1.5 6","from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Accent 2, Dotted variant 4",{"name":"Accent 2, Dotted","width":120,"height":20,"color":"#5D36FF","weight":1.5,"dash":"1.5 6","from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Accent 1 variant 1",{"name":"Accent 1","width":120,"height":0,"color":"#07838F","weight":1.5,"dash":null,"from":false,"to":true,"routing":"Straight","type":"Directional Arrow"}],
 ["SAP Connector: Accent 1 variant 2",{"name":"Accent 1","width":120,"height":0,"color":"#07838F","weight":1.5,"dash":null,"from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Accent 1 variant 3",{"name":"Accent 1","width":120,"height":0,"color":"#07838F","weight":1.5,"dash":null,"from":false,"to":false,"routing":"Straight","type":"Line"}],
 ["SAP Connector: Accent 1 variant 4",{"name":"Accent 1","width":120,"height":20,"color":"#07838F","weight":1.5,"dash":null,"from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Accent 1, Dashed variant 1",{"name":"Accent 1, Dashed","width":120,"height":0,"color":"#07838F","weight":1.5,"dash":"4.5 4.5","from":false,"to":true,"routing":"Entity-Relation","type":"Directional Arrow"}],
 ["SAP Connector: Accent 1, Dashed variant 2",{"name":"Accent 1, Dashed","width":120,"height":0,"color":"#07838F","weight":1.5,"dash":"4.5 4.5","from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Accent 1, Dashed variant 3",{"name":"Accent 1, Dashed","width":120,"height":0,"color":"#07838F","weight":1.5,"dash":"4.5 4.5","from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Accent 1, Dashed variant 4",{"name":"Accent 1, Dashed","width":120,"height":20,"color":"#07838F","weight":1.5,"dash":"4.5 4.5","from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Accent 1, Dotted variant 1",{"name":"Accent 1, Dotted","width":120,"height":0,"color":"#07838F","weight":1.5,"dash":"1.5 6","from":false,"to":true,"routing":"Entity-Relation","type":"Directional Arrow"}],
 ["SAP Connector: Accent 1, Dotted variant 2",{"name":"Accent 1, Dotted","width":120,"height":0,"color":"#07838F","weight":1.5,"dash":"1.5 6","from":true,"to":true,"routing":"Entity-Relation","type":"Bidirectional Arrow"}],
 ["SAP Connector: Accent 1, Dotted variant 3",{"name":"Accent 1, Dotted","width":120,"height":0,"color":"#07838F","weight":1.5,"dash":"1.5 6","from":false,"to":false,"routing":"Entity-Relation","type":"Line"}],
 ["SAP Connector: Accent 1, Dotted variant 4",{"name":"Accent 1, Dotted","width":120,"height":20,"color":"#07838F","weight":1.5,"dash":"1.5 6","from":false,"to":true,"routing":"Orthogonal","type":"Directional Arrow"}],
 ["SAP Connector: Firewall 2",{"name":"Firewall 2","width":120,"height":0,"color":"#D20A0A","weight":3,"dash":null,"from":false,"to":false,"routing":"Straight","type":"Line"}],
 ["SAP Connector: Firewall 3",{"name":"Firewall 3","width":120,"height":0,"color":"#c35500","weight":3,"dash":null,"from":false,"to":false,"routing":"Straight","type":"Line"}],
]);
const sapUserClientConnector='SAP Essentials: User and Client arrow';
sapConnectors.set(sapUserClientConnector,{color:'#475E75',weight:1,from:false,to:true,routing:'Straight',type:'Directional Arrow'});
const sapSamlIncoming='SAP Essentials: SAML/OIDC incoming';
const sapSamlOutgoing='SAP Essentials: SAML/OIDC outgoing';
sapConnectors.set(sapSamlIncoming,{color:'#188918',weight:1.5,from:false,to:false,routing:'Straight',type:'Line'});
sapConnectors.set(sapSamlOutgoing,{color:'#188918',weight:1.5,from:false,to:true,routing:'Orthogonal',type:'Directional Arrow'});
const sapIdpGreen='SAP Essentials: IdP authentication';
const sapIdpPurple='SAP Essentials: IdP authorization';
const sapIdpElbow='SAP Essentials: IdP authorization elbow';
for(const [kind,color,routing] of [[sapIdpGreen,'#188918','Straight'],[sapIdpPurple,'#470BED','Straight'],[sapIdpElbow,'#470BED','Orthogonal']]){
 sapConnectors.set(kind,{color,weight:1.5,dash:'4.5 4.5',from:false,to:false,routing,type:'Line'});
}
const sapHttpsIncoming='SAP Essentials: HTTPS incoming';
const sapHttpsOutgoing='SAP Essentials: HTTPS outgoing';
const sapStoreScim='SAP Essentials: User Store to SCIM';
const sapStoreOutgoing='SAP Essentials: SCIM outgoing';
for(const [kind,color,from,to,routing,ports] of [
 [sapHttpsIncoming,'#475E75',false,false,'Orthogonal',[[.5,.5],[0,.5]]],
 [sapHttpsOutgoing,'#475E75',false,true,'Straight',[[1,.5],[.5,.5]]],
 [sapStoreScim,'#470BED',true,false,'Straight',[[.5,1],[.5,0]]],
 [sapStoreOutgoing,'#470BED',false,false,'Straight',[[.5,1],[.5,.5]]],
]){
 sapConnectors.set(kind,{color,weight:1.5,from,to,routing,ports,type:to?'Directional Arrow':'Line'});
}
const sapComponentsUserClientEdges=[
 ['SAP Components: User to client',{ports:[[.5,1.625],[89/170,0]]}],
 ['SAP Components: Client to endpoint',{ports:[[1,.5],[.5,.5]]}],
];
for(const [kind,style] of sapComponentsUserClientEdges){
 sapConnectors.set(kind,{...sapConnectors.get(sapUserClientConnector),...style});
}
const sapComponentsLegendConnector='SAP Components: Legend sample';
sapConnectors.set(sapComponentsLegendConnector,{color:'#354A5F',weight:1.5,from:false,to:true,routing:'Straight',type:'Directional Arrow',ports:[[.5,.5],[.5,.5]]});
const sapDefaultConnectors=new Map([
 ['Direct one-directional','Direct, One-directional'],
 ['Direct bidirectional','Direct, Bi-directional'],
 ['Indirect one-directional','Indirect, One-directional'],
 ['Indirect bidirectional','Indirect, Bi-directional'],
 ['Optional one-directional','Optional, One-directional'],
 ['Optional bidirectional','Optional, Bi-directional'],
 ['Direct elbow','Direct, Elbow'],
 ['Optional elbow','Optional, Elbow'],
 ['Indirect elbow','Indirect, Elbow'],
 ['Plain direct','Plain, Direct'],
 ['Plain indirect','Plain, Indirect'],
 ['Plain optional','Plain Optional'],
 ['Default firewall','Default, Firewall'],
].map(([name,original])=>['SAP Default Connector: '+name,{...sapConnectors.get('SAP Connector: '+original),name,markerSize:4}]));
for(const [kind,connector] of sapDefaultConnectors)sapConnectors.set(kind,connector);
const aws18Arrows=new Map([
 ['default_left','Default (left)','block',''],['default_right','Default (left)','','block'],['default_double','Default (double)','block','block'],
 ['thin_left','Open (thin, left)','openThin',''],['thin_right','Open (thin, left)','','openThin'],['thin_double','Open (thin, double)','openThin','openThin'],
 ['open_left','Open (left)','open',''],['open_right','Open (left)','','open'],['open_double','Open (double)','open','open'],
].map(([id,name,start,end])=>['AWS18 / Arrows: '+id,{name,start,end}]));
const cumulusStencils=new Map(cumulusArtwork.map((entry,index)=>[
 'Cumulus: '+(index+1)+' '+entry.name,{...entry,tags:[entry.tags].flat().join(' ').toLowerCase()},
]));
const cumulusConnectors=new Map([...cumulusStencils].filter(([,entry])=>entry.type==='edge').map(([kind,{style}])=>[
 kind,{color:style.strokeColor??'#000000',weight:1,dash:style.dashPattern,from:true,to:true,markerSize:9},
]));
const gcpPaths=new Map(gcpPathsArtwork.map(([name,tags,width,height,color,weight,markerSize,dash])=>[
 'GCP / Paths: '+name,{name,tags,width,height,color,weight,markerSize,to:true,thin:true,routing:'Orthogonal',
  dash:dash?.split(' ').map(value=>Number(value)*weight).join(' ')},
]));
const attachablePaletteConnectors={
 ...Object.fromEntries([...gcpPaths.keys()].map(kind=>[kind,'Line'])),
 ...Object.fromEntries([...cumulusConnectors.keys()].map(kind=>[kind,'Line'])),
 ...Object.fromEntries([...aws18Arrows.keys()].map(key=>[key,'Line'])),
 ...Object.fromEntries([...sapConnectors].map(([key,connector])=>[key,connector.type])),
 'Manual Line':'Directional Arrow',
 'Filled Edge':'Line',
 'Tapered Arrow':'Line',
 'Horizontal Elbow':'Directional Arrow',
 'Vertical Elbow':'Directional Arrow',
 'Isometric Edge 1':'Line',
 'Isometric Edge 2':'Line',
 'Bidirectional Arrow':'Line',
 Arrow:'Line',
 Curve:'Directional Arrow',
 'Dashed Line':'Line',
 'Dotted Line':'Line',
 Line:'Line',
 'Bidirectional Connector':'Bidirectional Arrow',
 'Directional Connector':'Directional Arrow',
 'Link Connector':'Line',
 'Connector with Label':'Directional Arrow',
 'Connector with Labels':'Directional Arrow',
 'Connector with Symbol':'Directional Arrow',
};
const miscPartialRectangles=new Set(['Partial Rectangle (Top and Bottom)','Partial Rectangle (Left and Right)','Partial Rectangle (Open Top)']);
const miscLinearShapes={
 'Horizontal Crossbar':{width:120,height:20,name:'',lineWidth:1},
 'Vertical Crossbar':{width:20,height:120,name:'',lineWidth:1},
 'Left Curly Brace':{width:20,height:120,name:''},
 'Right Curly Brace':{width:20,height:120,name:''},
 'Horizontal Line':{width:160,height:10,name:'',lineWidth:2},
 'Vertical Line':{width:10,height:160,name:'',lineWidth:2},
 'Horizontal Backbone':{width:160,height:10,name:'',lineWidth:4},
 'Vertical Backbone':{width:10,height:160,name:'',lineWidth:4},
};
function paletteConnectorRouting(kind){return sapConnectors.get(kind)?.routing??gcpPaths.get(kind)?.routing??(kind==='Curve'?'Curved':aws18Arrows.has(kind)||kind==='Horizontal Elbow'||kind==='Vertical Elbow'||kind==='Manual Line'||kind==='Filled Edge'?'Orthogonal':'Straight');}
const generalPrimitives={
 Arc:{width:50,height:50,name:'',fillEnabled:false,lineWidth:1},
 Zigzag:{width:160,height:20,name:'',fillEnabled:false,lineWidth:1},
 Waypoint:{width:20,height:20,name:'',fillEnabled:false,lineWidth:1},
 'Isometric Cube':{width:90,height:100,name:''},
 'Isometric Square':{width:150,height:90,name:'',aspectLocked:true},
 Process:{width:120,height:60,name:''},
 Diamond:{width:80,height:80,name:''},
 Parallelogram:{width:120,height:60,name:''},
 Hexagon:{width:120,height:80,name:''},
 Triangle:{width:60,height:80,name:''},
 Rectangle:{width:120,height:60,name:''},
 'Rounded Rectangle':{width:120,height:60,name:''},
 Ellipse:{width:120,height:80,name:''},
 Square:{width:80,height:80,name:'',aspectLocked:true},
 Circle:{width:80,height:80,name:'',aspectLocked:true},
 Text:{width:60,height:30,name:'Text',fillEnabled:false,lineEnabled:false,text:{'Word Wrap':false}},
 Textbox:{width:180,height:120,name:'Heading\nLorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',fillEnabled:false,lineEnabled:false,text:{Alignment:'Left',Vertical:'Top'}},
 Cylinder:{width:60,height:80,name:''},
 Cloud:{width:120,height:80,name:''},
 Document:{width:120,height:80,name:''},
 'Internal Storage':{width:80,height:80,name:''},
 Cube:{width:120,height:80,name:''},
 Step:{width:120,height:80,name:''},
 Trapezoid:{width:120,height:60,name:''},
 Tape:{width:120,height:100,name:''},
 Note:{width:80,height:100,name:''},
 'Misc: Note':{width:150,height:150,name:'The size of the font in this note will change so that it fits within the note shape',
  fill:'#fff9b2',lineEnabled:false,gradient:true,gradientDirection:'North',gradientColor:'#fff2a1',text:{Size:20,'Font Color':'#000000'}},
 Card:{width:80,height:100,name:''},
 Callout:{width:120,height:80,name:''},
 'Wedge Callout':{width:120,height:80,name:''},
 Actor:{width:30,height:60,name:'Actor',text:{'Word Wrap':false}},
 Or:{width:60,height:80,name:''},
 And:{width:60,height:80,name:''},
 'Data Storage':{width:100,height:80,name:''},
 Container:{width:200,height:200,name:''},
 'Vertical Container':{width:200,height:200,text:{'Word Wrap':false}},
 'Horizontal Container':{width:200,height:200,text:{'Word Wrap':false}},
 'List Item':{width:80,height:30,fillEnabled:false,lineEnabled:false,text:{Alignment:'Left'}},
};
const advancedPrimitives={
 'Double Rectangle':{doubleOutline:true,width:120,height:80,base:'Rectangle'},
 'Double Rounded Rectangle':{doubleOutline:true,width:120,height:80,base:'Rounded Rectangle'},
 'Double Ellipse':{doubleOutline:true,width:100,height:60,base:'Ellipse'},
 'Double Square':{doubleOutline:true,width:80,height:80,base:'Rectangle',aspectLocked:true},
 'Double Circle':{doubleOutline:true,width:80,height:80,base:'Ellipse',aspectLocked:true},
 'Tape Data':{width:80,height:80,flowOutline:true},
 'Manual Input':{width:80,height:80,flowOutline:true},
 'Loop Limit':{width:100,height:80,flowOutline:true},
 'Off Page Connector':{width:80,height:80,flowOutline:true},
 Delay:{width:80,height:40,flowOutline:true},
 Display:{width:80,height:40,flowOutline:true},
 'Arrow Left':{width:100,height:60,arrowAngle:180},
 'Arrow Right':{width:100,height:60,arrowAngle:0},
 'Arrow Up':{width:60,height:100,arrowAngle:270},
 'Arrow Down':{width:60,height:100,arrowAngle:90},
 'Double Arrow':{width:100,height:60,arrowAngle:0,twoHeads:true},
 'Double Arrow Vertical':{width:60,height:100,arrowAngle:90,twoHeads:true},
 User:{width:40,height:60,profile:true},
 Cross:{width:80,height:80,profile:true},
 Corner:{width:80,height:80,profile:true},
 Tee:{width:80,height:80,profile:true},
 'Advanced Data Store':{width:60,height:60,dataStore:true},
 'Advanced Or':{width:80,height:80,base:'Ellipse',divider:'M0 32H160M80 0V64'},
 Sum:{width:80,height:80,base:'Ellipse',divider:'M23.2 9.28L136.8 54.72M136.8 9.28L23.2 54.72'},
 'Ellipse with horizontal divider':{width:80,height:80,base:'Ellipse',divider:'M0 32H160'},
 'Ellipse with vertical divider':{width:80,height:80,base:'Ellipse',divider:'M80 0V64'},
 Sort:{width:80,height:80,path:'M80 0L160 32L80 64L0 32Z',line:'M0 32H160'},
 Collate:{width:80,height:80,path:'M0 0H160L80 32ZM0 64H160L80 32Z'},
 Switch:{width:60,height:60,path:'M0 0Q80 32 160 0Q80 32 160 64Q80 32 0 64Q80 32 0 0Z',ports:[[0,0],[.5,.25],[1,0],[.25,.5],[.75,.5],[0,1],[.5,.75],[1,1]]},
};
// Library stencil geometry adapted from jgraph/drawio, src/main/webapp/js/stencils.min.js.
// Upstream stencil license: the icon sets and stencil libraries included in this
// software, and any derivatives thereof (including conversions to other formats,
// traced reproductions, substantially similar visual representations, or AI-generated
// images created using these icons as reference or training input), may not be used
// as software assets in, distributed for use with, or incorporated into Atlassian
// products or products distributed through the Atlassian marketplace or plugin
// ecosystem, without explicit written permission.
// This restriction does not apply to end-user diagram output (such as exported
// images or documents) created using this software.
const basicStencilData=[
 ["4 Point Star",92,92,[[1,null,null,null,"path","M46 0 L56 36 L92 46 L56 56 L46 92 L36 56 L0 46 L36 36 Z"]]],
 ["6 Point Star",96,84.5,[[1,null,null,null,"path","M23 28.9 L23 0 L48 14.4 L73 0 L73 28.9 L96 42.2 L73 55.6 L73 84.5 L48 70 L23 84.5 L23 55.6 L0 42.2 Z"]]],
 ["8 Point Star",96,96,[[1,null,null,null,"path","M28 28 L28 0 L48 20 L68 0 L68 28 L96 28 L76 48 L96 68 L68 68 L68 96 L48 76 L28 96 L28 68 L0 68 L20 48 L0 28 Z"]]],
 ["Banner",96,50,[[1,null,null,null,"path","M0 50 L38 50 A2.5 2.5 0 0 0 40.5 47.5 L40.5 40 L55.5 40 L55.5 47.5 A2.5 2.5 0 0 0 58 50 L96 50 L83 30 L96 10 L70.5 10 L70.5 2.5 A2.5 2.5 0 0 0 68 0 L28 0 A2.5 2.5 0 0 0 25.5 2.5 L25.5 10 L0 10 L13 30 Z"],[0,null,null,null,"path","M40.5 47.5 A2.5 2.5 0 0 0 38 45 L28 45 A2.5 2.5 0 1 1 28 40 L68 40 A2.5 2.5 0 0 1 68 45 L58 45 A2.5 2.5 0 0 0 55.5 47.5 M25.5 42.5 L25.5 10 M70.5 42.5 L70.5 10"]]],
 ["Cloud Callout",90.41,61.4,[[1,null,"round",null,"path","M12.1 31.8 A8 8 0 1 1 12.1 16.8 A12 12 0 0 1 33.1 8.8 A14 14 0 0 1 59.1 8.8 A12 12 0 0 1 79.1 16.8 A8 8 0 1 1 79.1 31.8 A12 12 0 0 1 58.1 38.8 A14 14 0 0 1 34.1 38.8 A10 8 0 0 1 12.1 31.8 Z"],[0,null,null,null,"rect",0,0,0,0],[1,null,null,null,"ellipse",9.1,46.1,12,5.4],[1,null,null,null,"ellipse",4.3,53.5,7.6,3.6],[1,null,null,null,"ellipse",0,58.8,4.8,2.6]]],
 ["Cloud Rect",212.54,175.05,[[1,null,null,null,"path","M8.46 0 C3.79 0 0 3.79 0 8.46 C0 11.02 1.17 13.44 3.16 15.05 C1.16 16.65 0 19.08 0 21.64 C0 24.2 1.17 26.62 3.16 28.22 C1.16 29.83 0 32.25 0 34.81 C0 37.38 1.17 39.8 3.16 41.4 C1.16 43.01 0 45.43 0 47.99 C0 50.55 1.17 52.98 3.16 54.58 C1.16 56.18 0 58.61 0 61.17 C0 63.73 1.17 66.15 3.16 67.76 C1.16 69.36 0 71.79 0 74.35 C0 76.91 1.17 79.33 3.16 80.93 C1.16 82.54 0 84.96 0 87.53 C0 90.09 1.17 92.51 3.16 94.11 C1.16 95.71 0 98.14 0 100.7 C0 103.26 1.17 105.68 3.16 107.29 C1.16 108.89 0 111.32 0 113.88 C0 116.44 1.17 118.86 3.16 120.47 C1.16 122.07 0 124.49 0 127.06 C0 129.62 1.17 132.04 3.16 133.64 C1.16 135.25 0 137.67 0 140.23 C0 142.79 1.17 145.22 3.16 146.82 C1.16 148.42 0 150.85 0 153.41 C0 155.97 1.17 158.39 3.16 160 C1.16 161.6 0 164.03 0 166.59 C0 171.26 3.79 175.05 8.46 175.05 C11.29 175.05 13.94 173.63 15.5 171.27 C17.07 173.63 19.71 175.05 22.55 175.05 C25.34 175.05 27.95 173.67 29.53 171.37 C31.1 173.67 33.71 175.05 36.5 175.05 C39.29 175.05 41.9 173.67 43.48 171.37 C45.05 173.67 47.66 175.05 50.45 175.05 C53.24 175.05 55.85 173.67 57.43 171.37 C59 173.67 61.61 175.05 64.4 175.05 C67.19 175.05 69.8 173.67 71.38 171.37 C72.95 173.67 75.56 175.05 78.35 175.05 C81.14 175.05 83.75 173.67 85.33 171.37 C86.91 173.67 89.51 175.05 92.3 175.05 C95.09 175.05 97.7 173.67 99.28 171.37 C100.86 173.67 103.46 175.05 106.25 175.05 C109.04 175.05 111.65 173.67 113.23 171.37 C114.81 173.67 117.41 175.05 120.2 175.05 C122.99 175.05 125.61 173.67 127.18 171.37 C128.76 173.67 131.36 175.05 134.15 175.05 C136.94 175.05 139.56 173.67 141.13 171.37 C142.71 173.67 145.32 175.05 148.1 175.05 C150.9 175.05 153.51 173.67 155.08 171.37 C156.66 173.67 159.27 175.05 162.06 175.05 C164.85 175.05 167.46 173.67 169.03 171.37 C170.61 173.67 173.22 175.05 176 175.05 C178.8 175.05 181.41 173.67 182.98 171.37 C184.56 173.67 187.17 175.05 189.96 175.05 C192.8 175.05 195.45 173.61 197.02 171.24 C198.58 173.62 201.23 175.05 204.08 175.05 C208.75 175.05 212.54 171.26 212.54 166.59 C212.54 164.03 211.38 161.61 209.38 160 C211.38 158.4 212.54 155.97 212.54 153.41 C212.54 150.85 211.38 148.43 209.38 146.83 C211.38 145.22 212.54 142.8 212.54 140.23 C212.54 137.67 211.38 135.25 209.38 133.65 C211.38 132.04 212.54 129.62 212.54 127.06 C212.54 124.5 211.38 122.08 209.38 120.47 C211.38 118.87 212.54 116.44 212.54 113.88 C212.54 111.32 211.38 108.9 209.38 107.29 C211.38 105.69 212.54 103.26 212.54 100.7 C212.54 98.14 211.38 95.72 209.38 94.12 C211.38 92.51 212.54 90.09 212.54 87.53 C212.54 84.97 211.38 82.54 209.38 80.94 C211.38 79.33 212.54 76.91 212.54 74.35 C212.54 71.79 211.38 69.37 209.38 67.76 C211.38 66.16 212.54 63.73 212.54 61.17 C212.54 58.61 211.38 56.19 209.38 54.58 C211.38 52.98 212.54 50.56 212.54 47.99 C212.54 45.43 211.38 43.01 209.38 41.41 C211.38 39.8 212.54 37.38 212.54 34.81 C212.54 32.25 211.38 29.83 209.38 28.23 C211.38 26.62 212.54 24.2 212.54 21.64 C212.54 19.08 211.38 16.66 209.38 15.05 C211.38 13.45 212.54 11.02 212.54 8.46 C212.54 3.79 208.75 0 204.08 0 C201.24 0 198.58 1.44 197.02 3.81 C195.46 1.43 192.8 0 189.96 0 C187.16 0 184.55 1.38 182.98 3.68 C181.4 1.38 178.79 0 176 0 C173.21 0 170.6 1.38 169.02 3.68 C167.45 1.38 164.84 0 162.06 0 C159.26 0 156.65 1.38 155.07 3.68 C153.5 1.38 150.89 0 148.1 0 C145.31 0 142.7 1.38 141.12 3.68 C139.55 1.38 136.94 0 134.15 0 C131.36 0 128.75 1.38 127.17 3.68 C125.6 1.38 122.99 0 120.2 0 C117.41 0 114.8 1.38 113.22 3.68 C111.65 1.38 109.04 0 106.25 0 C103.46 0 100.85 1.38 99.27 3.68 C97.7 1.38 95.09 0 92.3 0 C89.51 0 86.9 1.38 85.32 3.68 C83.75 1.38 81.14 0 78.35 0 C75.56 0 72.95 1.38 71.37 3.68 C69.79 1.38 67.19 0 64.4 0 C61.61 0 59 1.38 57.42 3.68 C55.84 1.38 53.24 0 50.45 0 C47.66 0 45.05 1.38 43.47 3.68 C41.89 1.38 39.29 0 36.5 0 C33.71 0 31.09 1.38 29.52 3.68 C27.94 1.38 25.34 0 22.55 0 C19.71 0 17.07 1.42 15.5 3.78 C13.94 1.42 11.29 0 8.46 0 Z"]]],
 ["Cone",99,96.91,[[1,null,null,null,"path","M49.5 0 L99 88 A25 4.5 0 1 1 0 88 Z"],[1,null,null,null,"path","M0 88 A25 4.5 0 1 1 99 88"]]],
 ["Cross",98,98,[[1,null,null,null,"path","M0 34 L34 34 L34 0 L64 0 L64 34 L98 34 L98 64 L64 64 L64 98 L34 98 L34 64 L0 64 Z"]]],
 ["Document",99,98,[[1,null,null,null,"path","M98 14 L98 98 L0 98 L0 0 L84 0 Z"],[0,null,null,null,"path","M84 0 A18 10 0 0 1 79 9 L98 14.3"]]],
 ["Flash",60,95.5,[[1,null,null,6,"path","M0 95.5 L20 75.5 L3 61.5 L20 49.5 L3 31.5 L34 0 L60 25.5 L36 39.5 L50 53.5 L29 65.5 L42 76.5 Z"]]],
 ["Half Circle",98,49,[[1,null,null,null,"path","M0 0 A44.5 44.5 0 1 0 98 0 Z"]]],
 ["Heart",103.89,94.74,[[1,null,null,null,"path","M51.94 94.74 C55.79 90.78 77.8 68.16 91.56 54.03 C103.89 41.37 103.62 22.91 92.42 11.46 C81.21 0 63.09 0.05 51.94 11.56 C40.79 0.05 22.67 0 11.47 11.45 C0.26 22.9 0 41.36 12.32 54.03 C26.08 68.16 48.09 90.78 51.94 94.74 Z"]]],
 ["Loud Callout",93.3,59.9,[[1,null,null,10,"path","M14.9 43.9 L9.3 46.7 L11.1 40.9 L6.6 43.9 L8.3 39.2 L2.8 40.8 L6.6 36.4 L0.9 36.2 L5.8 32.7 L0 30.8 L5.3 28.2 L0.3 25.6 L5.9 24.19 L0.8 19.9 L6.5 19.8 L2.8 15.1 L8.2 16.1 L5.9 11.3 L11.5 13.2 L10.2 8.7 L15.7 10.6 L14.9 6.15 L19.2 9.3 L19.8 4.3 L23.4 8 L23.8 3.4 L28.5 6.9 L30.3 1.3 L33.3 6.2 L34.7 0.6 L38.2 6 L40.6 0 L42.8 5.8 L45.6 0 L47.1 6 L51.3 1 L50.8 6.3 L55.4 0.6 L55.1 6.6 L60.5 1.4 L61.1 7.1 L66.1 2.7 L66.2 8.7 L71.9 4.4 L70.5 10 L77.6 6.2 L74.9 11.8 L83.9 7.8 L80.1 13.6 L88.1 11.9 L85.2 17 L91.2 16.9 L87 20.1 L93.3 21.2 L87.9 24 L93.2 25.8 L86.8 26.8 L92.4 30.3 L86.6 30.8 L90.9 34.8 L84.2 33.5 L87.8 38.8 L82 36.6 L84.7 41.7 L79.2 40.7 L79.8 46 L76.3 42.9 L75.6 48.6 L72 44.7 L71.7 51.2 L68 46 L66.2 52.1 L63.7 46.6 L61.2 53.7 L59.7 47.6 L56.9 53.8 L55 48.1 L52.8 53.9 L50.9 48.1 L48.4 54.5 L47 48.1 L44.4 53.7 L43.2 47.4 L40.1 54.2 L38.8 47.4 L36.3 54.7 L35.6 47.8 L32.4 55.1 L30.9 46.6 L28.6 53.3 L26.8 47.8 L3.8 59.9 Z"]]],
 ["Moon",77.05,103.05,[[1,null,null,null,"path","M37.05 0 A48 48 0 1 0 77.05 92 A60 60 0 0 1 37.05 0 Z"]]],
 ["No Symbol",100,100,[[1,null,null,null,"path","M0 50 A35 35 0 0 1 100 50 A35 35 0 0 1 0 50 Z M78.95 69.7 A35 35 0 0 0 30.3 21.05 Z M21.15 30.3 A35 35 0 0 0 69.7 79 Z"]]],
 ["Octagon",98,98,[[1,null,null,null,"path","M0 29 L29 0 L69 0 L98 29 L98 69 L69 98 L29 98 L0 69 Z"]]],
 ["Orthogonal Triangle",97,97,[[1,null,null,null,"path","M0 97 L0 0 L97 97 Z"]]],
 ["Oval Callout",109.43,63.15,[[1,null,null,15,"path","M20.53 46.15 A49 25 0 1 1 31.53 50.15 A30 30 0 0 1 9.03 63.15 A30 30 0 0 0 20.53 46.15 Z"]]],
 ["Parallelepiped",97,60,[[1,null,null,null,"path","M0 60 L23.5 0 L97 0 L73.5 60 Z"]]],
 ["Pentagon",97,90,[[1,null,null,null,"path","M18.5 90 L0 33 L48.5 0 L97 33 L78.5 90 Z"]]],
 ["Pointed Oval",50.93,100,[[1,null,null,null,"path","M25.46 0 A75 75 0 0 0 25.46 100 A75 75 0 0 0 25.46 0 Z"]]],
 ["Rectangular Callout",98,60,[[1,null,null,10,"path","M15 43 L0 43 L0 0 L98 0 L98 43 L29 43 L4 60 Z"]]],
 ["Rounded Rectangular Callout",98,60,[[1,null,null,15,"path","M15.5 43 L5 43 A5 5 0 0 1 0 38 L0 5 A5 5 0 0 1 5 0 L93 0 A5 5 0 0 1 98 5 L98 38 A5 5 0 0 1 93 43 L29 43 A30 30 0 0 1 4 60 A30 30 0 0 0 15.5 43 Z"]]],
 ["Smiley",98,98,[[1,null,null,null,"ellipse",0,0,98,98],[0,2,null,null,"path","M11 54 A38 27 0 1 0 87 54"],[0,null,null,null,"rect",0,0,0,0],[1,null,null,null,"path","M16 51 L6 57"],[1,null,null,null,"path","M82 51 L92 57"],[1,6,null,null,"ellipse",24,27,6,16],[1,6,null,null,"ellipse",68,27,6,16]]],
 ["Star",95,90,[[1,null,null,null,"path","M0 33 L36.4 33 L47.5 0 L58.6 33 L95 33 L66 55.1 L77.5 90 L47.5 68.4 L17.5 90 L29 55.1 Z"]]],
 ["Sun",95,95,[[1,null,null,null,"ellipse",17.5,17.5,60,60],[1,null,null,null,"path","M42.5 14.5 L47.5 0 L52.5 14.5 Z"],[1,null,null,null,"path","M42.5 80.5 L47.5 95 L52.5 80.5 Z"],[1,null,null,null,"path","M14.5 42.5 L0 47.5 L14.5 52.5 Z"],[1,null,null,null,"path","M80.5 42.5 L95 47.5 L80.5 52.5 Z"],[1,null,null,null,"path","M67.5 20.5 L81.2 13.9 L74.5 27.5 Z"],[1,null,null,null,"path","M67.5 74.5 L81.2 81.1 L74.5 67.5 Z"],[1,null,null,null,"path","M27.5 20.5 L13.8 13.9 L20.5 27.5 Z"],[1,null,null,null,"path","M27.5 74.5 L13.8 81.1 L20.5 67.5 Z"]]],
 ["Tick",84.4,97.54,[[1,null,null,null,"path","M0.36 66.69 A12 12 0 0 1 16.36 58.69 A20 20 0 0 1 26.36 69.69 A200 200 0 0 1 63.36 5.69 A18 18 0 0 1 80.36 1.69 A4.5 4.5 0 0 1 83.36 8.69 A230 230 0 0 0 35.36 94.69 A20 20 0 0 1 17.36 94.69 A100 100 0 0 0 0.36 68.69 A2 2 0 0 1 0.36 66.69 Z"]]],
 ["Trapezoid",97,98,[[1,null,null,null,"path","M0 98 L23.5 0 L73.5 0 L97 98 Z"]]],
 ["Wave",98,56.7,[[1,null,null,null,"path","M0 8.7 A20 20 0 0 1 33 8.7 A20 20 0 0 0 65 8.7 A20 20 0 0 1 98 8.7 L98 48.7 A20 20 0 0 0 65 48.7 A20 20 0 0 1 33 48.7 A20 20 0 0 0 0 48.7 Z"]]],
 ["X",96,98,[[1,null,null,null,"path","M0 0 L28 0 L48 29 L68 0 L96 0 L62 49 L96 98 L68 98 L48 69 L28 98 L0 98 L32 49 Z"]]],
];
const registerStencils=(library,data)=>new Map(data.map(([name,width,height,parts])=>[library+': '+name,{width,height,parts,name}]));
const basicStencils=registerStencils('Basic',basicStencilData);
// Connection constraints from the pinned basic.xml stencil bundle.
const basicPorts={
 "4 Point Star":[[0.5,0],[0.5,1],[0,0.5],[1,0.5]],
 "6 Point Star":[[0.24,0],[0.24,1],[0.76,0],[0.76,1],[0,0.5],[1,0.5]],
 "8 Point Star":[[0.29,0],[0.29,1],[0.71,0],[0.71,1],[0,0.29],[0,0.71],[1,0.29],[1,0.71]],
 "Banner":[[0.5,0],[0.5,0.8],[0.13,0.6],[0.87,0.6]],
 "Cloud Callout":[[0.5,0],[0.5,0.74],[0.015,0.4],[0.993,0.4],[0.01,0.995]],
 "Cloud Rect":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.988,0.014],[0.988,0.986],[0.012,0.986],[0.012,0.014]],
 "Cone":[[0.5,0],[0.5,1]],
 "Cross":[[0.5,0],[0.5,1],[0,0.5],[1,0.5]],
 "Document":[[0.5,0],[0.5,1],[0,0.5],[1,0.5]],
 "Flash":[[0.565,0],[0,0.995]],
 "Half Circle":[[0.5,0],[0.5,1]],
 "Heart":[[0.5,0.115],[0.5,1],[0.07,0.5],[0.93,0.5]],
 "Loud Callout":[[0.49,0],[0.52,0.91],[0,0.51],[0.99,0.503],[0.04,1]],
 "Moon":[[0.48,0],[1,0.89]],
 "No Symbol":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.145,0.145],[0.145,0.855],[0.855,0.145],[0.855,0.855]],
 "Octagon":[[0.5,0],[0.5,1],[0,0.5],[1,0.5]],
 "Orthogonal Triangle":[[0,0],[0,1],[1,1],[0.5,0.5]],
 "Oval Callout":[[0.5,0.045],[0.5,0.84],[0.045,0.45],[0.945,0.45],[0.08,1]],
 "Parallelepiped":[[0.5,0],[0.5,1],[0.12,0.5],[0.88,0.5],[0.24,0],[1,0],[0.76,1],[0,1]],
 "Pentagon":[[0.5,0],[0,0.365],[1,0.365],[0.81,1],[0.19,1]],
 "Pointed Oval":[[0.5,0],[0.5,1],[0.125,0.5],[0.875,0.5],[0.791,0.25],[0.791,0.75],[0.209,0.75],[0.209,0.25]],
 "Rectangular Callout":[[0.5,0],[0.5,0.715],[0,0.355],[1,0.355],[0.04,1]],
 "Rounded Rectangular Callout":[[0.5,0],[0.5,0.715],[0,0.355],[1,0.355],[0.04,1]],
 "Smiley":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.145,0.145],[0.145,0.855],[0.855,0.145],[0.855,0.855]],
 "Star":[[0.5,0],[0.5,0.76],[0,0.367],[1,0.367],[0.185,1],[0.815,1]],
 "Sun":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.145,0.145],[0.145,0.855],[0.855,0.145],[0.855,0.855]],
 "Tick":[[0.9,0.01],[0.32,0.992],[0,0.7],[1,0.06]],
 "Trapezoid":[[0.5,0],[0.5,1],[0.12,0.5],[0.88,0.5],[0.24,0],[0,1],[0.76,0],[1,1]],
 "Wave":[[0.5,0.295],[0.5,1],[0,0.5],[1,0.5]],
 "X":[[0.5,0.29],[0.5,0.71],[0.33,0.5],[0.65,0.5],[0,0],[0,1],[1,0],[1,1]],
};
const arrowStencilData=[
 ["Arrow Down",70,97.5,[[1,null,null,null,"path","M20 0 L20 59 L0 59 L35 97.5 L70 59 L50 59 L50 0 Z"]]],
 ["Arrow Left",97.5,70,[[1,null,null,null,"path","M97.5 20 L38.5 20 L38.5 0 L0 35 L38.5 70 L38.5 50 L97.5 50 Z"]]],
 ["Arrow Right",97.5,70,[[1,null,null,null,"path","M0 20 L59 20 L59 0 L97.5 35 L59 70 L59 50 L0 50 Z"]]],
 ["Arrow Up",70,97.5,[[1,null,null,null,"path","M20 97.5 L20 38.5 L0 38.5 L35 0 L70 38.5 L50 38.5 L50 97.5 Z"]]],
 ["Bent Left Arrow",97.01,97,[[1,null,null,null,"path","M68 97 L68 48 A5 5 0 0 0 63 43 L38 43 L38 56 L0 28 L38 0 L38 13 L63 13 A35 35 0 0 1 97 48 L97 97 Z"]]],
 ["Bent Right Arrow",97.01,97,[[1,null,null,null,"path","M29.01 97 L29.01 48 A5 5 0 0 1 34.01 43 L59.01 43 L59.01 56 L97.01 28 L59.01 0 L59.01 13 L34.01 13 A35 35 0 0 0 0.01 48 L0.01 97 Z"]]],
 ["Bent Up Arrow",97,83.5,[[1,null,null,null,"path","M0 53.5 L54 53.5 L54 23.5 L42 23.5 L69 0 L97 23.5 L84 23.5 L84 83.5 L0 83.5 Z"]]],
 ["Callout Double Arrow",50,97.5,[[1,null,null,null,"path","M15 24 L15 19 L6 19 L25 0 L44 19 L35 19 L35 24 L50 24 L50 74 L35 74 L35 79 L44 79 L25 97.5 L6 79 L15 79 L15 74 L0 74 L0 24 Z"]]],
 ["Callout Quad Arrow",97,97,[[1,null,null,null,"path","M38.5 23.5 L38.5 18.5 L29.5 18.5 L48.5 0 L67.5 18.5 L58.5 18.5 L58.5 23.5 L73.5 23.5 L73.5 38.5 L78.5 38.5 L78.5 29.5 L97 48.5 L78.5 67.5 L78.5 58.5 L73.5 58.5 L73.5 73.5 L58.5 73.5 L58.5 78.5 L67.5 78.5 L48.5 97 L29.5 78.5 L38.5 78.5 L38.5 73.5 L23.5 73.5 L23.5 58.5 L18.5 58.5 L18.5 67.5 L0 48.5 L18.5 29.5 L18.5 38.5 L23.5 38.5 L23.5 23.5 Z"]]],
 ["Callout Up Arrow",60,98,[[1,null,null,null,"path","M20 39 L20 19 L11 19 L30 0 L49 19 L40 19 L40 39 L60 39 L60 98 L0 98 L0 39 Z"]]],
 ["Chevron Arrow",96,60,[[1,null,null,null,"path","M30 30 L0 0 L66 0 L96 30 L66 60 L0 60 Z"]]],
 ["Circular Arrow",97,69.5,[[1,null,null,null,"path","M0 44.5 A44.5 44.5 0 0 1 89 44.5 L97 44.5 L77 69.5 L57 44.5 L65 44.5 A20.5 20.5 0 0 0 24 44.5 Z"]]],
 ["Jump-in Arrow 1",96,99.41,[[1,null,"round",null,"path","M30 60.41 L48 60.41 A60 60 0 0 0 0 2.41 A75 75 0 0 1 78 60.41 L96 60.41 L63 99.41 Z"]]],
 ["Jump-in Arrow 2",96,99.41,[[1,null,"round",null,"path","M66 60.41 L48 60.41 A60 60 0 0 1 96 2.41 A75 75 0 0 0 18 60.41 L0 60.41 L33 99.41 Z"]]],
 ["Left and Up Arrow",96.5,96.5,[[1,null,null,null,"path","M23.5 53.5 L53.5 53.5 L53.5 23.5 L41.5 23.5 L68.5 0 L96.5 23.5 L83.5 23.5 L83.5 83.5 L23.5 83.5 L23.5 96.5 L0 68.5 L23.5 41.5 Z"]]],
 ["Left Sharp Edged Head Arrow",97.5,60,[[1,null,null,null,"path","M97.5 20 L18.5 20 L30.5 0 L18.5 0 L0 30 L18.5 60 L30.5 60 L18.5 40 L97.5 40 Z"]]],
 ["Notched Signal-in Arrow",96.5,30,[[1,null,null,null,"path","M0 0 L83 0 L96.5 15 L83 30 L0 30 L13 15 Z"]]],
 ["Quad Arrow",97.5,97.5,[[1,null,null,null,"path","M39 39 L39 19 L30 19 L49 0 L68 19 L59 19 L59 39 L79 39 L79 30 L97.5 49 L79 68 L79 59 L59 59 L59 79 L68 79 L49 97.5 L30 79 L39 79 L39 59 L19 59 L19 68 L0 49 L19 30 L19 39 Z"]]],
 ["Right Notched Arrow",96.5,70,[[1,null,null,null,"path","M0 20 L58 20 L58 0 L96.5 35 L58 70 L58 50 L0 50 L13 35 Z"]]],
 ["Sharp Edged Arrow",97.5,60,[[1,null,null,null,"path","M97.5 20 L18.5 20 L27.5 5 L18.5 0 L0 30 L18.5 60 L27.5 55 L18.5 40 L97.5 40 Z"]]],
 ["Signal-in Arrow",97.5,30,[[1,null,null,null,"path","M0 0 L84 0 L97.5 15 L84 30 L0 30 Z"]]],
 ["Slender Left Arrow",97.5,60,[[1,null,null,null,"path","M97.5 20 L18.5 20 L18.5 0 L0 30 L18.5 60 L18.5 40 L97.5 40 Z"]]],
 ["Slender Two Way Arrow",97.5,60,[[1,null,null,null,"path","M78.5 20 L18.5 20 L18.5 0 L0 30 L18.5 60 L18.5 40 L78.5 40 L78.5 60 L97.5 30 L78.5 0 Z"]]],
 ["Slender Wide Tailed Arrow",96.5,60,[[1,null,null,null,"path","M58.5 20 L18.5 20 L18.5 0 L0 30 L18.5 60 L18.5 40 L58.5 40 L73.5 60 L96.5 60 L76.5 30 L96.5 0 L73.5 0 Z"]]],
 ["Striped Arrow",97.5,70,[[1,null,null,null,"path","M24 20 L59 20 L59 0 L97.5 35 L59 70 L59 50 L24 50 Z"],[1,null,null,null,"rect",8,20,12,30],[1,null,null,null,"rect",0,20,4,30]]],
 ["Stylised Notched Arrow",96.5,60,[[1,null,null,8,"path","M0 5 L68 20 L58 0 L96.5 30 L58 60 L68 45 L0 55 L13 30 Z"]]],
 ["Triad Arrow",97.5,68,[[1,null,null,null,"path","M39 39 L39 19 L30 19 L49 0 L68 19 L59 19 L59 39 L79 39 L79 30 L97.5 49 L79 68 L79 59 L39 59 L19 59 L19 68 L0 49 L19 30 L19 39 Z"]]],
 ["Two Way Arrow Horizontal",96,60,[[1,null,null,null,"path","M63 15 L63 0 L96 30 L63 60 L63 45 L33 45 L33 60 L0 30 L33 0 L33 15 Z"]]],
 ["Two Way Arrow Vertical",60,96,[[1,null,null,null,"path","M15 63 L0 63 L30 96 L60 63 L45 63 L45 33 L60 33 L30 0 L0 33 L15 33 Z"]]],
 ["U Turn Arrow",97,98,[[1,null,null,null,"path","M0 44.5 A44.5 44.5 0 0 1 89 44.5 L97 44.5 L77 69.5 L57 44.5 L65 44.5 A20.5 20.5 0 0 0 24 44.83 L24 98 L0 98 Z"]]],
 ["U Turn Down Arrow",97,62,[[1,null,null,null,"path","M97 62 L97 32 A30 30 0 0 0 33 32 L46 32 L23 62 L0 32 L13 32 A32 32 0 0 1 45 0 L65 0 A30 30 0 0 0 53 3 A30 30 0 0 1 78 32 L78 62 Z"]]],
 ["U Turn Left Arrow",62,97,[[1,null,null,null,"path","M0 0 L30 0 A30 30 0 0 1 30 64 L30 51 L0 74 L30 97 L30 84 A32 32 0 0 0 62 52 L62 32 A30 30 0 0 1 59 44 A30 30 0 0 0 30 19 L0 19 Z"]]],
 ["U Turn Right Arrow",62,97,[[1,null,null,null,"path","M62 0 L32 0 A30 30 0 0 0 32 64 L32 51 L62 74 L32 97 L32 84 A32 32 0 0 1 0 52 L0 32 A30 30 0 0 0 3 44 A30 30 0 0 1 32 19 L62 19 Z"]]],
 ["U Turn Up Arrow",97,62,[[1,null,null,null,"path","M97 0 L97 30 A30 30 0 0 1 33 30 L46 30 L23 0 L0 30 L13 30 A32 32 0 0 0 45 62 L65 62 A30 30 0 0 1 53 59 A30 30 0 0 0 78 30 L78 0 Z"]]],
];
const arrowStencils=registerStencils('Arrows',arrowStencilData);
// Connection constraints from the pinned arrows.xml stencil bundle.
const arrowPorts={
 "Arrow Down":[[0.5,0],[0.5,1]],
 "Arrow Left":[[0,0.5],[1,0.5]],
 "Arrow Right":[[0,0.5],[1,0.5]],
 "Arrow Up":[[0.5,0],[0.5,1]],
 "Bent Left Arrow":[[0.85,1],[0,0.29]],
 "Bent Right Arrow":[[0.15,1],[1,0.29]],
 "Bent Up Arrow":[[0.71,0],[0,0.82]],
 "Callout Double Arrow":[[0.5,0],[0.5,1]],
 "Callout Quad Arrow":[[0.5,0],[0.5,1],[0,0.5],[1,0.5]],
 "Callout Up Arrow":[[0.5,0]],
 "Chevron Arrow":[[0.31,0.5],[1,0.5]],
 "Circular Arrow":[[0.12,0.64],[0.794,1]],
 "Jump-in Arrow 1":[[0,0.024],[0.657,1]],
 "Jump-in Arrow 2":[[1,0.024],[0.343,1]],
 "Left and Up Arrow":[[0,0.71],[0.71,0]],
 "Left Sharp Edged Head Arrow":[[0,0.5],[1,0.5]],
 "Notched Signal-in Arrow":[[0.13,0.5],[1,0.5]],
 "Quad Arrow":[[0.5,0],[0.5,1],[0,0.5],[1,0.5]],
 "Right Notched Arrow":[[0.13,0.5],[1,0.5]],
 "Sharp Edged Arrow":[[0,0.5],[1,0.5]],
 "Signal-in Arrow":[[0,0.5],[1,0.5]],
 "Slender Left Arrow":[[0,0.5],[1,0.5]],
 "Slender Two Way Arrow":[[0,0.5],[1,0.5]],
 "Slender Wide Tailed Arrow":[[0,0.5],[0.8,0.5]],
 "Striped Arrow":[[0,0.5],[1,0.5]],
 "Stylised Notched Arrow":[[0.13,0.5],[1,0.5]],
 "Triad Arrow":[[0,0.72],[1,0.72],[0.5,0]],
 "Two Way Arrow Horizontal":[[0,0.5],[1,0.5]],
 "Two Way Arrow Vertical":[[0.5,0],[0.5,1]],
 "U Turn Arrow":[[0.12,1],[0.792,0.71]],
 "U Turn Down Arrow":[[0.91,1],[0.237,1]],
 "U Turn Left Arrow":[[0,0.76],[0,0.1]],
 "U Turn Right Arrow":[[1,0.76],[1,0.1]],
 "U Turn Up Arrow":[[0.91,0],[0.237,0]],
};
const flowchartStencils=registerStencils('Flowchart',[
 ["Annotation 1",50,98,[[0,null,null,null,"path","M50 0 L0 0 L0 98 L50 98"]]],
 ["Annotation 2",100,98,[[0,null,null,null,"path","M100 0 L50 0 L50 98 L100 98"],[0,null,null,null,"path","M0 49 L50 49"]]],
 ["Card",98,60,[[1,null,null,null,"path","M19 0 L93 0 A5 5 0 0 1 98 5 L98 55 A5 5 0 0 1 93 60 L5 60 A5 5 0 0 1 0 55 L0 20 L19 0 Z"]]],
 ["Collate",96.82,98,[[1,null,null,null,"path","M92.41 0 A6 3.5 -15 0 1 95.41 5 L1.41 93 A6 3.5 -15 0 0 4.41 98 L92.41 98 A6 3.5 15 0 0 95.41 93 L1.41 5 A6 3.5 15 0 1 4.41 0 L92.41 0 Z"]]],
 ["Data",98.77,60.24,[[1,null,null,null,"path","M19.37 5.12 A6 12 0 0 1 24.37 0.12 L93.37 0.12 A5 4 0 0 1 98.37 5.12 L79.37 55.12 A6 12 0 0 1 74.37 60.12 L4.37 60.12 A5 4 0 0 1 0.37 55.12 Z"]]],
 ["Database",60,60,[[1,null,null,null,"path","M0 50 L0 10 A30 10 0 0 1 60 10 L60 50 A30 10 0 0 1 0 50 Z"],[0,null,null,null,"path","M0 10 A30 10 0 0 0 60 10"]]],
 ["Decision",100,100,[[1,null,null,null,"path","M50 0 L100 50 L50 100 L0 50 Z"]]],
 ["Delay",98.25,60,[[1,null,null,null,"path","M0 5 A5 5 0 0 1 5 0 L79 0 A33 33 0 0 1 79 60 L5 60 A5 5 0 0 1 0 55 L0 5 Z"]]],
 ["Direct Data",98,60,[[1,null,null,null,"path","M9 0 L89 0 A9 30 0 1 1 89 60 L9 60 A9 30 0 1 1 9 0 Z"],[0,null,null,null,"path","M89 0 A9 30 0 1 0 89 60"]]],
 ["Display",98.25,60,[[1,null,null,null,"path","M0 30 A60 60 0 0 1 39 0 L79 0 A33 33 0 0 1 79 60 L39 60 A60 60 0 0 1 0 30 Z"]]],
 ["Document",98,60.9,[[1,null,null,null,"path","M0 5 A5 5 0 0 1 5 0 L93 0 A5 5 0 0 1 98 5 L98 55 A70 70 0 0 0 49 55 A70 70 0 0 1 0 55 Z"]]],
 ["Extract or Measurement",95.01,60.84,[[1,null,null,null,"path","M3.5 60.84 L91.5 60.84 A3.5 3.5 0 0 0 94.5 55.84 L49.5 0.84 A3.5 3.5 0 0 0 45.5 0.84 L0.5 55.84 A3.5 3.5 0 0 0 3.5 60.84 Z"]]],
 ["Internal Storage",70,70,[[1,null,null,null,"rect",0,0,70,70,5.0001],[0,null,null,null,"path","M0 15 L70 15"],[0,null,null,null,"path","M15 0 L15 70"]]],
 ["Loop Limit",98,60,[[1,null,null,null,"path","M19 0 L79 0 L98 20 L98 55 A5 5 0 0 1 93 60 L5 60 A5 5 0 0 1 0 55 L0 20 L19 0 Z"]]],
 ["Manual Input",98.05,60,[[1,null,null,null,"path","M0 28.73 A5 5 0 0 1 3.7 24 L91.7 0.17 A5 5 0 0 1 98 5 L98 55 A5 5 0 0 1 94 60 L5 60 A5 5 0 0 1 0 55 L0 28.73 Z"]]],
 ["Manual Operation",98.79,60.04,[[1,null,null,null,"path","M0.39 5.04 A5 4 0 0 1 5.39 0.04 L93.39 0.04 A5 4 0 0 1 98.39 5.04 L79.39 55.04 A6.5 6.5 0 0 1 74.39 60.04 L24.39 60.04 A6.5 6.5 0 0 1 19.39 55.04 L0.39 5.04 Z"]]],
 ["Merge or Storage",95.01,60.84,[[1,null,null,null,"path","M3.5 0 L91.5 0 A3.5 3.5 0 0 1 94.5 5 L49.5 60 A3.5 3.5 0 0 1 45.5 60 L0.5 5 A3.5 3.5 0 0 1 3.5 0 Z"]]],
 ["Multi-Document",88,60.28,[[1,null,null,null,"path","M10 5 A5 5 0 0 1 15 0 L83 0 A5 5 0 0 1 88 5 L88 45 A50 50 0 0 0 49 45 A50 50 0 0 1 10 45 Z"],[1,null,null,null,"path","M5 10 A5 5 0 0 1 10 5 L78 5 A5 5 0 0 1 83 10 L83 50 A50 50 0 0 0 44 50 A50 50 0 0 1 5 50 Z"],[1,null,null,null,"path","M0 15 A5 5 0 0 1 5 10 L73 10 A5 5 0 0 1 78 15 L78 55 A50 50 0 0 0 39 55 A50 50 0 0 1 0 55 Z"]]],
 ["Off-page Reference",60,60,[[1,null,null,null,"path","M0 0 L60 0 L60 30 L30 60 L0 30 Z"]]],
 ["On-page Reference",60,60,[[1,null,null,null,"ellipse",0,0,60,60]]],
 ["Or",70,70,[[1,null,null,null,"ellipse",0,0,70,70],[0,null,null,null,"path","M10 60 L60 10"],[0,null,null,null,"path","M10 10 L60 60"]]],
 ["Or 2",70,70,[[1,null,null,null,"ellipse",0,0,70,70],[0,null,null,null,"path","M0 35 L70 35"],[0,null,null,null,"path","M35 0 L35 70"]]],
 ["Paper Tape",98,61.81,[[1,null,null,null,"path","M0 5.9 A70 70 0 0 0 49 5.9 A70 70 0 0 1 98 5.9 L98 55.9 A70 70 0 0 0 49 55.9 A70 70 0 0 1 0 55.9 L0 5.9 Z"]]],
 ["Parallel Mode",94,40,[["#ffff00",null,null,null,"path","M47 15 L52 20 L47 25 L42 20 L47 15 Z M27 15 L32 20 L27 25 L22 20 L27 15 Z M67 15 L72 20 L67 25 L62 20 L67 15 Z"],[0,null,null,null,"path","M0 0 L94 0"],[0,null,null,null,"path","M0 40 L94 40"]]],
 ["Predefined Process",98,60,[[1,null,null,null,"rect",0,0,98,60,4.0308],[0,null,null,null,"path","M14 0 L14 60"],[0,null,null,null,"path","M84 0 L84 60"]]],
 ["Preparation",97.11,60,[[1,null,null,null,"path","M20.56 5 A15 15 0 0 1 31.56 0 L65.56 0 A15 15 0 0 1 76.56 5 L96.56 28 A5 5 0 0 1 96.56 32 L76.56 55 A15 15 0 0 1 65.56 60 L31.56 60 A15 15 0 0 1 20.56 55 L0.56 32 A5 5 0 0 1 0.56 28 L20.56 5 Z"]]],
 ["Process",100,100,[[1,null,null,null,"rect",0,0,100,100,6]]],
 ["Sequential Data",99,99,[[1,null,null,null,"ellipse",0,0,99,99],[0,null,null,null,"path","M49.5 99 L99 99"]]],
 ["Sort",98,98,[[1,null,null,null,"path","M51 1 L97 47 A2.5 2.5 0 0 1 97 51 L51 97 A2.5 2.5 0 0 1 47 97 L1 51 A2.5 2.5 0 0 1 1 47 L47 1 A2.5 2.5 0 0 1 51 1 Z"],[0,null,null,null,"path","M0 49 L98 49"]]],
 ["Start 1",99,60,[[1,null,null,null,"ellipse",0,0,99,60]]],
 ["Start 2",99,99,[[1,null,null,null,"ellipse",0,0,99,99]]],
 ["Stored Data",96.51,60,[[1,null,null,null,"path","M10 0 L96 0 A1.5 1.5 0 0 1 96 2 A10 30 0 0 0 96 58 A1.5 1.5 0 0 1 96 60 L10 60 A10 30 0 0 1 10 0 Z"]]],
 ["Summing Function",70,70,[[1,null,null,null,"ellipse",0,0,70,70],[0,null,null,null,"path","M0 35 L70 35"],[0,null,null,null,"path","M35 0 L35 70"]]],
 ["Summing Junction",70,70,[[1,null,null,null,"ellipse",0,0,70,70],[0,null,null,null,"path","M10 60 L60 10"],[0,null,null,null,"path","M10 10 L60 60"]]],
 ["Terminator",98,60,[[1,null,null,null,"path","M30 0 L68 0 A30 30 0 0 1 68 60 L30 60 A30 30 0 0 1 30 0 Z"]]],
 ["Transfer",97.5,70,[[1,null,null,null,"path","M0 20 L59 20 L59 0 L97.5 35 L59 70 L59 50 L0 50 Z"]]],
]);
// Navigation artwork from the pinned android/android.xml stencil.
const androidNavigationStencils=registerStencils('Android',[
 ["Navigation Bar 1",174,30,[[1,{"stroke":"none"},null,null,"rect",0,0,174,30],[0,null,null,null,"path","M18 12 L40 12 A4 4 0 1 1 40 20 L30 20 M25 8 L18 12 L25 16 M85 8 L100 13 L100 22 L70 22 L70 13 Z M132 6 L158 6 L158 16"],[0,null,null,null,"rect",128,10,26,11]]],
 ["Navigation Bar 1 Landscape",280,30,[[1,{"stroke":"none"},null,null,"rect",0,0,280,30],[0,null,null,null,"path","M25 12 L47 12 A4 4 0 1 1 47 20 L37 20 M32 8 L25 12 L32 16 M140 8 L155 13 L155 22 L125 22 L125 13 Z M223.75 8.25 L249.75 8.25 L249.75 18.25"],[0,null,null,null,"rect",219.75,12.25,26,11]]],
 ["Navigation Bar 1 Vertical",30,280,[[1,{"stroke":"none"},null,null,"rect",0,0,30,280],[0,null,null,null,"path","M4 232 L23 232 A3.5 3.5 0 1 1 23 239 L14 239 M10 228 L4 232 L10 236 M15 133 L26 137 L26 144 L4 144 L4 137 Z M6 39 L25 39 L25 47"],[0,null,null,null,"rect",3,42,19,8]]],
 ["Navigation Bar 2",174,30,[[1,{"stroke":"none"},null,null,"rect",0,0,174,30],["#999999",{"stroke":"none"},null,null,"path","M46 0 A25 25 0 0 1 46 30 L16 30 A25 25 0 0 1 16 0 Z"],[0,{"stroke":"#ffffff"},null,null,"path","M18 12 L40 12 A4 4 0 1 1 40 20 L30 20 M25 8 L18 12 L25 16"],[0,null,null,null,"path","M85 8 L100 13 L100 22 L70 22 L70 13 Z M132 6 L158 6 L158 16"],[0,null,null,null,"rect",128,10,26,11]]],
 ["Navigation Bar 3",174,30,[[1,{"stroke":"none"},null,null,"rect",0,0,174,30],["#999999",{"stroke":"none"},null,null,"path","M100 0 A25 25 0 0 1 100 30 L70 30 A25 25 0 0 1 70 0 Z"],[0,null,null,null,"path","M18 12 L40 12 A4 4 0 1 1 40 20 L30 20 M25 8 L18 12 L25 16"],[0,{"stroke":"#ffffff"},null,null,"path","M85 8 L100 13 L100 22 L70 22 L70 13 Z"],[0,null,null,null,"rect",128,10,26,11],[0,null,null,null,"path","M132 6 L158 6 L158 16"]]],
 ["Navigation Bar 3 Landscape",280,30,[[1,{"stroke":"none"},null,null,"rect",0,0,280,30],["#999999",{"stroke":"none"},null,null,"path","M155 0 A25 25 0 0 1 155 30 L125 30 A25 25 0 0 1 125 0 Z"],[0,null,null,null,"path","M25 12 L47 12 A4 4 0 1 1 47 20 L37 20 M32 8 L25 12 L32 16"],[0,{"stroke":"#ffffff"},null,null,"path","M140 8 L155 13 L155 22 L125 22 L125 13 Z"],[0,null,null,null,"rect",219.75,12.25,26,11],[0,null,null,null,"path","M223.75 8.25 L249.75 8.25 L249.75 18.25"]]],
 ["Navigation Bar 4",174,30,[[1,{"stroke":"none"},null,null,"rect",0,0,174,30],["#999999",{"stroke":"none"},null,null,"path","M158 0 A25 25 0 0 1 158 30 L128 30 A25 25 0 0 1 128 0 Z"],[0,null,null,null,"path","M18 12 L40 12 A4 4 0 1 1 40 20 L30 20 M25 8 L18 12 L25 16 M85 8 L100 13 L100 22 L70 22 L70 13 Z"],[0,{"stroke":"#ffffff"},null,null,"rect",128,10,26,11],[0,{"stroke":"#ffffff"},null,null,"path","M132 6 L158 6 L158 16"]]],
 ["Navigation Bar 5",174,30,[[1,{"stroke":"none"},null,null,"rect",0,0,174,30],[0,null,null,null,"path","M85 8 L100 13 L100 22 L70 22 L70 13 Z M132 6 L158 6 L158 16 M22 13 L31 18 L40 13"],[0,null,null,null,"rect",128,10,26,11]]],
 ["Navigation Bar 5 Vertical",30,280,[[1,{"stroke":"none"},null,null,"rect",0,0,30,280],[0,null,null,null,"path","M15 133 L26 137 L26 144 L4 144 L4 137 Z M6 39 L25 39 L25 47 M7 232 L15 238 L23 232"],[0,null,null,null,"rect",3,42,19,8]]],
 ["Navigation Bar 6",174,30,[[1,{"stroke":"none"},null,null,"rect",0,0,174,30],["#999999",{"stroke":"none"},null,null,"path","M46 0 A25 25 0 0 1 46 30 L16 30 A25 25 0 0 1 16 0 Z"],[0,null,null,null,"path","M85 8 L100 13 L100 22 L70 22 L70 13 Z M132 6 L158 6 L158 16"],[0,null,null,null,"rect",128,10,26,11],[0,{"stroke":"#ffffff"},null,null,"path","M22 13 L31 18 L40 13"]]],
]);
const androidNavigationSize=({name})=>name.endsWith('Vertical')?{width:30,height:320}:{width:name.endsWith('Landscape')?320:185,height:30};
// Connection constraints from the pinned flowchart.xml stencil bundle.
const flowchartPorts={
 "Annotation 1":[[0.5,0],[0.5,1],[0,0.5],[0,0],[0,1],[1,0],[1,1]],
 "Annotation 2":[[0.5,0],[0.5,1],[0,0.5],[1,0],[1,1]],
 "Card":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.1,0.16],[0.015,0.98],[0.985,0.02],[0.985,0.98]],
 "Collate":[[0.5,0],[0.5,1],[0,0.02],[0,0.98],[1,0.02],[1,0.98]],
 "Data":[[0.5,0],[0.5,1],[0.095,0.5],[0.905,0.5],[0.23,0.02],[0.015,0.98],[0.985,0.02],[0.77,0.98]],
 "Database":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0,0.15],[0,0.85],[1,0.15],[1,0.85]],
 "Decision":[[0.5,0],[0.5,1],[0,0.5],[1,0.5]],
 "Delay":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.02,0.015],[0.02,0.985],[0.81,0],[0.81,1]],
 "Direct Data":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.08,0],[0.08,1],[0.91,0],[0.91,1]],
 "Display":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.2,0.14],[0.2,0.86],[0.92,0.14],[0.92,0.86]],
 "Document":[[0.5,0],[0.5,0.9],[0,0.5],[1,0.5],[0.02,0.015],[0,0.9],[0.98,0.015],[1,0.9]],
 "Extract or Measurement":[[0.5,0],[0.5,1],[0.22,0.5],[0.78,0.5],[0.01,0.97],[0.99,0.97]],
 "Internal Storage":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.02,0.015],[0.02,0.985],[0.98,0.015],[0.98,0.985]],
 "Loop Limit":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.1,0.15],[0.02,0.985],[0.9,0.15],[0.98,0.985]],
 "Manual Input":[[0.5,0.195],[0.5,1],[0,0.5],[1,0.5],[0.02,0.985],[0.98,0.015],[0.98,0.985]],
 "Manual Operation":[[0.5,0],[0.5,1],[0.1,0.5],[0.9,0.5],[0.02,0.015],[0.22,0.985],[0.98,0.015],[0.78,0.985]],
 "Merge or Storage":[[0.5,0],[0.5,1],[0.224,0.5],[0.776,0.5],[0.013,0.017],[0.987,0.017]],
 "Multi-Document":[[0.5,0],[0.5,0.88],[0,0.5],[1,0.5],[0.08,0.1],[0,0.91],[0.98,0.02],[0.885,0.91]],
 "Off-page Reference":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0,0],[1,0]],
 "On-page Reference":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.145,0.145],[0.145,0.855],[0.855,0.145],[0.855,0.855]],
 "Or":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.145,0.145],[0.145,0.855],[0.855,0.145],[0.855,0.855]],
 "Or 2":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.145,0.145],[0.145,0.855],[0.855,0.145],[0.855,0.855]],
 "Paper Tape":[[0.5,0.09],[0.5,0.91],[0,0.5],[1,0.5],[0,0.09],[0,0.91],[1,0.09],[1,0.91]],
 "Parallel Mode":[[0.5,0],[0.5,1],[0,0],[0,1],[1,0],[1,1]],
 "Predefined Process":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.02,0.015],[0.02,0.985],[0.98,0.015],[0.98,0.985]],
 "Preparation":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.26,0.02],[0.26,0.98],[0.74,0.02],[0.74,0.98]],
 "Process":[[0.5,0],[0.5,1],[0,0.5],[1,0.5]],
 "Sequential Data":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.145,0.145],[0.145,0.855],[0.855,0.145],[1,1]],
 "Sort":[[0.5,0],[0.5,1],[0,0.5],[1,0.5]],
 "Start 1":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.145,0.145],[0.145,0.855],[0.855,0.145],[0.855,0.855]],
 "Start 2":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.145,0.145],[0.145,0.855],[0.855,0.145],[0.855,0.855]],
 "Stored Data":[[0.5,0],[0.5,1],[0,0.5],[0.93,0.5],[0.1,0],[0.1,1],[0.995,0.01],[0.995,0.99]],
 "Summing Function":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.145,0.145],[0.145,0.855],[0.855,0.145],[0.855,0.855]],
 "Summing Junction":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.145,0.145],[0.145,0.855],[0.855,0.145],[0.855,0.855]],
 "Terminator":[[0.5,0],[0.5,1],[0,0.5],[1,0.5],[0.11,0.11],[0.11,0.89],[0.89,0.11],[0.89,0.89]],
 "Transfer":[[0,0.5],[1,0.5]],
};
const libraryStencils=new Map([...basicStencils,...arrowStencils,...flowchartStencils,...androidNavigationStencils]);
const diagramAssetBase='https://raw.githubusercontent.com/jgraph/drawio/44dc33fb1ec64c9675b4346e667191a4e0de24de/src/main/webapp/img/lib/';
const clipartFiles = {
 Computer:["computers",["Antivirus","Data_Filtering","Database","Database_Add","Database_Minus","Database_Move_Stack","Database_Remove","Fujitsu_Tablet","Harddrive","IBM_Tablet","Laptop","MacBook","Mainframe","Monitor","Monitor_Tower","Monitor_Tower_Behind","Netbook","Network","Network_2","Printer","Printer_Commercial","Secure_System","Server","Server_Rack","Server_Rack_Empty","Server_Rack_Partial","Server_Tower","Software","Stylus","Touch","USB_Hub","Virtual_Application","Virtual_Machine","Virus","Workstation","iMac","iPad"]],
 Finance:["finance",["Arrow_Down","Arrow_Up","Coins","Credit_Card","Dollar","Graph","Pie_Chart","Piggy_Bank","Safe","Shopping_Cart","Stock_Down","Stock_Up"]],
 Various:["general",["Battery_0","Battery_100","Battery_50","Battery_75","Battery_allstates","Bluetooth","Earth_globe","Empty_Folder","Full_Folder","Gear","Keys","Lock","Mouse_Pointer","Plug","Ships_Wheel","Star","Tire"]],
 Networking:["networking",["Bridge","Certificate","Certificate_Off","Cloud","Cloud_Computer","Cloud_Computer_Private","Cloud_Rack","Cloud_Rack_Private","Cloud_Server","Cloud_Server_Private","Cloud_Storage","Concentrator","Email","Firewall-page1","Firewall_02","Firewall","Ip_Camera","Modem","Print_Server","Print_Server_Wireless","Repeater","Router","Router_Icon","Switch","UPS","Wireless_Router","Wireless_Router_N","power_distribution_unit"]],
 People:["people",["Construction_Worker_Man","Construction_Worker_Man_Black","Construction_Worker_Woman","Construction_Worker_Woman_Black","Doctor_Man","Doctor_Man_Black","Doctor_Woman","Doctor_Woman_Black","Farmer_Man","Farmer_Man_Black","Farmer_Woman","Farmer_Woman_Black","Military_Officer","Military_Officer_Black","Military_Officer_Woman","Military_Officer_Woman_Black","Nurse_Man","Nurse_Man_Black","Nurse_Man_Green","Nurse_Man_Red","Nurse_Woman","Nurse_Woman_Black","Nurse_Woman_Green","Nurse_Woman_Red","Pilot_Man","Pilot_Man_Black","Pilot_Woman","Pilot_Woman_Black","Scientist_Man","Scientist_Man_Black","Scientist_Woman","Scientist_Woman_Black","Security_Man","Security_Man_Black","Security_Woman","Security_Woman_Black","Soldier","Soldier_Black","Suit_Man","Suit_Man_Black","Suit_Man_Blue","Suit_Man_Green","Suit_Man_Green_Black","Suit_Woman","Suit_Woman_Black","Suit_Woman_Blue","Suit_Woman_Green","Suit_Woman_Green_Black","Tech_Man","Tech_Man_Black","Telesales_Man","Telesales_Man_Black","Telesales_Woman","Telesales_Woman_Black","Waiter","Waiter_Black","Waiter_Woman","Waiter_Woman_Black","Worker_Black","Worker_Man","Worker_Woman","Worker_Woman_Black"]],
 Telecommunication:["telecommunication",["BlackBerry","Cellphone","HTC_smartphone","Palm_Treo","Signal_tower_off","Signal_tower_on","Telephone","iPhone"]],
};
const activeDirectoryFiles=[
 ["Active Directory","active_directory.svg",50,42.5,[[0.5,0.005,0],[0.5,1,0],[0.247,0.5,0],[0.75,0.5,0],[0.997,1,0],[0.003,1,0]]],
 ["CD / DVD","cd_dvd.svg",50,50,[[0.5,0,0],[0.502,1,0],[0,0.496,0],[1,0.504,0],[0.85,0.14,0],[0.86,0.85,0],[0.14,0.85,0],[0.148,0.143,0]]],
 ["Cell Phone","cell_phone.svg",21.0,50,[[0.5,0.065,0],[0.5,0.958,0],[0,0.445,0],[1,0.584,0],[0.952,0.03,0],[0.999,0.952,0],[0.013,0.822,0],[0.001,0.085,0]]],
 ["Cluster Server","cluster_server.svg",50,50,[[0.5,0,0],[0.5,1,0],[0,0.5,0],[1,0.5,0],[0.845,0.135,0],[0.865,0.845,0],[0.133,0.842,0],[0.148,0.143,0]]],
 ["Community Discussion","community_discussion.svg",50,45.0,[[0.5,0.033,0],[0.831,1,0],[0.003,0.194,0],[0.885,0.5,0],[0.6,0.095,0],[0.995,0.905,0],[0.548,0.861,0],[0.055,0.087,0]]],
 ["Data Jack","data_jack.svg",27.500000000000004,50,[[0.5,0.141,0],[0.5,0.861,0],[0,0.5,0],[1,0.5,0],[0.999,0.283,0],[0.999,1,0],[0.001,0.717,0],[0.001,0,0]]],
 ["Database","database.svg",50,37.0,[[0.502,0.047,0],[0.505,0.953,0],[0,0.5,0],[1,0.5,0],[0.95,0.176,0],[0.952,0.807,0],[0.058,0.817,0],[0.053,0.176,0]]],
 ["Database Cube","database_cube.svg",45.0,50,[[0.501,0,0],[0.5,1,0],[0.003,0.5,0],[1,0.5,0],[1,0.22,0],[1,0.792,0],[0,0.797,0],[0.006,0.218,0]]],
 ["Database Partition 2","database_partition_2.svg",50,37.0,[[0.502,0.047,0],[0.505,0.953,0],[0,0.5,0],[1,0.5,0],[0.95,0.176,0],[0.952,0.807,0],[0.058,0.817,0],[0.053,0.176,0]]],
 ["Database Partition 3","database_partition_3.svg",50,37.0,[[0.502,0.047,0],[0.505,0.953,0],[0,0.5,0],[1,0.5,0],[0.95,0.176,0],[0.952,0.807,0],[0.058,0.817,0],[0.053,0.176,0]]],
 ["Database Partition 4","database_partition_4.svg",50,37.0,[[0.502,0.047,0],[0.505,0.953,0],[0,0.5,0],[1,0.5,0],[0.95,0.176,0],[0.952,0.807,0],[0.058,0.817,0],[0.053,0.176,0]]],
 ["Database Partition 5","database_partition_5.svg",50,37.0,[[0.502,0.047,0],[0.505,0.953,0],[0,0.5,0],[1,0.5,0],[0.95,0.176,0],[0.952,0.807,0],[0.058,0.817,0],[0.053,0.176,0]]],
 ["Database Server","database_server.svg",41.0,50,[[0.459,0,0],[0.5,0.98,0],[0.009,0.54,0],[0.991,0.845,0],[0.695,0.1,0],[0.981,0.932,0],[0.01,0.885,0],[0.01,0.195,0]]],
 ["Databases","databases.svg",50,49.0,[[0.501,0.008,0],[0.5,0.992,0],[0,0.5,0],[1,0.5,0],[0.962,0.115,0],[0.98,0.859,0],[0.038,0.875,0],[0.03,0.123,0]]],
 ["Documents","documents.svg",33.0,50,[[0.5,0.075,0],[0.5,0.93,0],[0,0.393,0],[1,0.611,0],[0.999,0.258,0],[0.999,0.965,0],[0.001,0.75,0],[0.001,0.035,0]]],
 ["Domain Controller","domain_controller.svg",35.0,50,[[0.509,0.02,0],[0.5,0.892,0],[0,0.544,0],[0.866,0.5,0],[0.774,0.118,0],[0.999,0.672,0],[0.001,0.877,0],[0.001,0.21,0]]],
 ["Fax","fax.svg",50,37.5,[[0.525,0,0],[0.459,1,0],[0.039,0.5,0],[0.998,0.48,0],[0.99,0.324,0],[0.992,0.633,0],[0.008,0.806,0],[0.213,0.197,0]]],
 ["Firewall","firewall.svg",30.5,50,[[0.5,0.117,0],[0.5,0.885,0],[0.008,0.39,0],[0.996,0.61,0],[0.995,0.268,0],[0.995,0.952,0],[0.009,0.735,0],[0.009,0.045,0]]],
 ["Folder","folder.svg",36.5,50,[[0.111,0.005,0],[0.896,0.995,0],[0,0.5,0],[1,0.5,0],[0.972,0.253,0],[0.999,0.95,0],[0.001,0.64,0],[0.001,0.068,0]]],
 ["Folder Open","folder_open.svg",46.0,50,[[0.5,0.111,0],[0.925,1,0],[0,0.285,0],[1,0.5,0],[0.975,0.28,0],[1,0.957,0],[0.28,0.702,0],[0.261,0.003,0]]],
 ["Generic Node","generic_node.svg",50,49.0,[[0.524,0,0],[0.511,1,0],[0.007,0.505,0],[0.993,0.494,0],[0.99,0.22,0],[0.99,0.767,0],[0.01,0.767,0],[0.01,0.243,0]]],
 ["Generic Server","generic_server.svg",28.000000000000004,50,[[0.5,0.052,0],[0.5,0.948,0],[0,0.545,0],[1,0.454,0],[0.999,0.108,0],[0.999,0.8,0],[0.001,0.89,0],[0.001,0.2,0]]],
 ["Hard Disk","hard_disk.svg",50,27.0,[[0.5,0,0],[0.499,1,0],[0.003,0.5,0],[0.998,0.502,0],[0.93,0.149,0],[0.93,0.851,0],[0.07,0.851,0],[0.07,0.149,0]]],
 ["Home","home.svg",50,48.5,[[0.395,0,0],[0.49,1,0],[0,0.429,0],[1,0.455,0],[0.68,0.026,0],[0.892,0.814,0],[0.053,0.791,0],[0.283,0.047,0]]],
 ["Home Page","home_page.svg",50,45.0,[[0.451,0.003,0],[0.886,0.994,0],[0,0.435,0],[0.902,0.5,0],[0.902,0.003,0],[1,0.93,0],[0,0.866,0],[0,0.003,0]]],
 ["Input/Output Filter","input_output_filter.svg",33.5,50,[[0.114,0.003,0],[0.897,0.998,0],[0,0.5,0],[1,0.5,0],[0.999,0.303,0],[0.999,0.95,0],[0.001,0.695,0],[0.001,0.033,0]]],
 ["Interface","interface.svg",50,23.5,[[0.752,0,0],[0.751,1,0],[0.014,0.5,0],[0.988,0.503,0],[0.852,0.043,0],[0.862,0.946,0]]],
 ["Internet Cloud","internet_cloud.svg",50,31.5,[[0.522,0,0],[0.57,1,0],[0,0.562,0],[1,0.556,0],[0.905,0.274,0],[0.917,0.785,0],[0.1,0.872,0],[0.14,0.151,0]]],
 ["Internet Globe","internet_globe.svg",50,50,[[0.5,0,0],[0.5,1,0],[0,0.5,0],[1,0.501,0],[0.842,0.133,0],[0.865,0.845,0],[0.135,0.845,0],[0.148,0.143,0]]],
 ["Key","key.svg",50,37.0,[[0.166,0.007,0],[0.841,0.993,0],[0.07,0.5,0],[0.693,0.5,0],[0.915,0.653,0],[0.975,0.905,0],[0.153,0.611,0],[0.055,0.075,0]]],
 ["Laptop Client","laptop_client.svg",45.0,50,[[0.467,0,0],[0.504,1,0],[0.377,0.5,0],[0.997,0.506,0],[0.997,0.225,0],[0.997,0.787,0],[0.003,0.755,0],[0.384,0.035,0]]],
 ["List","list.svg",35.0,50,[[0.5,0.166,0],[0.5,0.841,0],[0,0.5,0],[1,0.5,0],[0.974,0.363,0],[0.992,0.98,0],[0.026,0.642,0],[0.008,0.02,0]]],
 ["Mac Client","mac_client.svg",47.0,50,[[0.225,0.003,0],[0.495,0.998,0],[0.026,0.5,0],[1,0.514,0],[0.952,0.37,0],[0.869,0.772,0],[0,0.787,0],[0.104,0.063,0]]],
 ["Mainframe","mainframe.svg",50,47.5,[[0.261,0,0],[0.734,1,0],[0,0.5,0],[1,0.5,0],[0.997,0.398,0],[1,0.847,0],[0.003,0.592,0],[0,0.148,0]]],
 ["Mainframe Host","mainframe_host.svg",36.0,50,[[0.472,0,0],[0.524,1,0],[0,0.49,0],[1,0.51,0],[0.999,0.185,0],[0.999,0.835,0],[0.001,0.817,0],[0.001,0.163,0]]],
 ["Meeting","meeting.svg",50,45.5,[[0.495,1,0],[0.01,0.5,0],[0.971,0.5,0],[0.817,0.02,0],[0.997,0.725,0],[0.008,0.744,0],[0.163,0.02,0]]],
 ["Modem","modem.svg",50,41.5,[[0.552,0.003,0],[0.454,0.997,0],[0,0.53,0],[1,0.483,0],[1,0.305,0],[1,0.662,0],[0.003,0.71,0],[0.003,0.35,0]]],
 ["My Sites","my_sites.svg",50,45.0,[[0.439,0,0],[0.5,0.911,0],[0.003,0.456,0],[0.89,0.5,0],[0.875,0,0],[0.997,0.919,0],[0.003,0.911,0],[0.003,0,0]]],
 ["Not Secure","not_secure.svg",44.0,50,[[0.844,0,0],[0.518,1,0],[0.003,0.521,0],[0.997,0.182,0],[0.963,0.045,0],[0.727,0.93,0],[0.003,0.787,0],[0.003,0.255,0]]],
 ["PDA","pda.svg",27.0,50,[[0.5,0.116,0],[0.5,0.963,0],[0,0.405,0],[0.955,0.5,0],[0.985,0.02,0],[0.874,0.937,0],[0.14,0.86,0],[0.015,0.103,0]]],
 ["Phone","phone.svg",50,39.5,[[0.5,0.047,0],[0.415,1,0],[0.056,0.5,0],[1,0.399,0],[0.992,0.162,0],[0.995,0.632,0],[0.003,0.75,0],[0.135,0.298,0]]],
 ["Printer","printer.svg",50,33.0,[[0.616,0,0],[0.524,1,0],[0.136,0.5,0],[1,0.455,0],[0.995,0.292,0],[0.995,0.617,0],[0.005,0.746,0],[0.39,0.19,0]]],
 ["Router","router.svg",50,38.0,[[0.5,0.157,0],[0.5,0.81,0],[0.169,0.5,0],[0.824,0.5,0],[0.997,0,0],[0.997,1,0],[0.003,1,0],[0.003,0,0]]],
 ["Secure","secure.svg",32.0,50,[[0.5,0.018,0],[0.5,0.96,0],[0,0.522,0],[1,0.5,0],[0.781,0.165,0],[0.999,0.927,0],[0.001,0.785,0],[0.172,0.07,0]]],
 ["Security","security.svg",31.5,50,[[0.44,0,0],[0.5,0.905,0],[0.107,0.5,0],[1,0.583,0],[0.809,0.15,0],[0.896,0.95,0],[0.048,0.785,0],[0.262,0.058,0]]],
 ["Server Farm","server_farm.svg",50,50,[[0.5,0,0],[0.5,1,0],[0,0.5,0],[1,0.5,0],[0.845,0.135,0],[0.865,0.845,0],[0.133,0.842,0],[0.148,0.143,0]]],
 ["Shadowed Router","shadowed_router.svg",41.0,50,[[0.55,0,0],[0.454,1,0],[0.058,0.5,0],[0.934,0.5,0],[1,0.205,0],[1,0.772,0],[0.003,0.805,0],[0,0.235,0]]],
 ["Site Collection","site_collection.svg",50,47.0,[[0.5,0,0],[0.5,1,0],[0,0.5,0],[1,0.5,0],[1,0,0],[1,1,0],[0,1,0],[0,0,0]]],
 ["SQL Server","sql_server.svg",38.5,50,[[0.44,0,0],[0.5,0.927,0],[0,0.495,0],[1,0.76,0],[0.668,0.093,0],[1,0.9,0],[0,0.81,0],[0,0.18,0]]],
 ["Sub-site","sub_site.svg",50,43.0,[[0.5,0,0],[0.5,1,0],[0,0.5,0],[1,0.5,0],[1,0,0],[1,1,0],[0,1,0],[0,0,0]]],
 ["Switch","switch.svg",50,50,[[0.491,0,0],[0.521,1,0],[0,0.821,0],[1,0.171,0],[1,0.03,0],[0.952,0.847,0],[0,0.967,0],[0.068,0.148,0]]],
 ["Tablet PC","tablet_pc.svg",36.5,50,[[0.13,0,0],[0.5,0.885,0],[0,0.5,0],[1,0.5,0],[0.91,0.105,0],[0.986,0.947,0],[0.024,0.697,0],[0.007,0.043,0]]],
 ["Tunnel","tunnel.svg",50,10.0,[[0.499,0,0],[0.5,1,0],[0.018,0.494,0],[0.983,0.494,0],[0.92,0.002,0],[0.922,0.998,0],[0.078,0.998,0],[0.078,0.002,0]]],
 ["User","user.svg",18.5,50,[[0.524,0.013,0],[0.561,0.988,0],[0,0.5,0],[1,0.427,0],[0.999,0.265,0],[0.877,0.94,0],[0.109,0.907,0],[0.001,0.195,0]]],
 ["User Accounts","user_accounts.svg",50,48.5,[[0.522,0,0],[0.459,1,0],[0.039,0.5,0],[0.998,0.5,0],[0.987,0.111,0],[0.915,1,0],[0.003,1,0],[0.043,0.155,0]]],
 ["Users","users.svg",33.0,50,[[0.778,0,0],[0.5,0.948,0],[0.053,0.5,0],[0.943,0.5,0],[0.897,0.043,0],[0.818,0.96,0],[0.05,0.775,0],[0.001,0.183,0]]],
 ["Vista Client","vista_client.svg",38.0,50,[[0.5,0.111,0],[0.497,0.995,0],[0,0.677,0],[1,0.686,0],[0.763,0.223,0],[1,0.795,0],[0,0.775,0],[0.175,0.03,0]]],
 ["Vista Terminal","vista_terminal.svg",32.5,50,[[0.121,0,0],[0.577,1,0],[0.008,0.5,0],[0.993,0.5,0],[0.992,0.31,0],[0.992,0.89,0],[0.177,0.892,0],[0.004,0.04,0]]],
 ["Web Server","web_server.svg",40.0,50,[[0.442,0,0],[0.5,0.958,0],[0,0.52,0],[1,0.744,0],[0.678,0.098,0],[0.934,0.902,0],[0,0.852,0],[0,0.188,0]]],
 ["Wiki Site","wiki_site.svg",50,50,[[0.44,0,0],[0.828,1,0],[0,0.5,0],[0.985,0.5,0],[0.88,0,0],[0.985,0.972,0],[0,0.757,0],[0,0,0]]],
 ["Windows Domain","windows_domain.svg",50,42.5,[[0.5,0.005,0],[0.5,1,0],[0.247,0.5,0],[0.75,0.5,0],[0.997,1,0],[0.003,1,0]]],
 ["Windows Router","windows_router.svg",40.0,50,[[0.436,0.007,0],[0.5,0.897,0],[0,0.52,0],[0.991,0.37,0],[0.99,0.115,0],[0.871,0.96,0],[0,0.847,0],[0,0.193,0]]],
 ["Windows Server","windows_server.svg",41.0,50,[[0.5,0.122,0],[0.552,0.993,0],[0,0.588,0],[1,0.454,0],[1,0.108,0],[1,0.8,0],[0,0.74,0],[0,0.435,0]]],
 ["Windows Server","windows_server_2.svg",40.0,50,[[0.434,0.01,0],[0.5,0.907,0],[0,0.517,0],[0.997,0.636,0],[0.662,0.105,0],[0.878,0.97,0],[0,0.842,0],[0,0.193,0]]],
 ["Wiring Hub","wiring_hub.svg",50,34.0,[[0.424,0,0],[0.578,1,0],[0,0.436,0],[1,0.564,0],[1,0.438,0],[1,0.691,0],[0,0.562,0],[0,0.309,0]]],
 ["Workspace Site","workspace_site.svg",50,48.5,[[0.429,0,0],[0.5,0.936,0],[0,0.38,0],[0.981,0.5,0],[0.857,0,0],[1,0.811,0],[0,0.76,0],[0,0,0]]],
 ["Workstation Client","workstation_client.svg",42.5,50,[[0.543,0,0],[0.462,1,0],[0,0.468,0],[0.919,0.5,0],[0.87,0.133,0],[1,0.79,0],[0,0.81,0],[0,0.125,0]]],
 ["Writer","writer.svg",48.0,50,[[0.573,0,0],[0.5,0.869,0],[0.369,0.5,0],[0.745,0.5,0],[0.974,0.043,0],[0.7,0.862,0],[0.003,0.975,0],[0.393,0.165,0]]],
 ["Writing","writing.svg",49.0,50,[[0.5,0.363,0],[0.5,0.604,0],[0.36,0.5,0],[0.604,0.5,0],[0.972,0.025,0],[0.003,0.975,0]]],
];
// Draw.io v31.4.2 Sidebar-SAP.js Essentials templates.
const sapEssentialsImage="SAP Essentials: 3rd party identity provider / identity management";
const sapEssentialsArtwork={"name":"3rd party identity provider / identity management","width":50,"height":50,"image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjUgLTAuNSAyOCAyOCIgaGVpZ2h0PSIyOCIgd2lkdGg9IjI4Ij4mI3hhOwkgIDxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+LnN0MCB7IHN0b3AtY29sb3I6IHJnYig5MSwgMTE1LCAxMzkpOyB9IC5zdDEgeyBzdG9wLWNvbG9yOiByZ2IoMzQsIDUzLCA3Mik7IH0gPC9zdHlsZT4mI3hhOwk8ZGVmcz4mI3hhOwkJPGxpbmVhckdyYWRpZW50IGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiB5Mj0iMjUuMzA5IiB4Mj0iMjMuNDU0IiB5MT0iMy40NzQiIHgxPSIyLjAzOSIgaWQ9IkEiPiYjeGE7CQkJPHN0b3AgY2xhc3M9InN0MCIvPiYjeGE7CQkJPHN0b3AgY2xhc3M9InN0MSIgb2Zmc2V0PSIxIi8+JiN4YTsJCTwvbGluZWFyR3JhZGllbnQ+JiN4YTsJPC9kZWZzPiYjeGE7CTxwYXRoIGZpbGw9InVybCgjQSkiIGQ9Ik0yMS43NDcgMTMuMmExMS4zNSAxMS4zNSAwIDAgMSA0LjE2NCAzLjk0NWMxLjA1OSAxLjY4IDEuNTg5IDMuNTc5IDEuNTg5IDUuNjk5djMuMTIzYzAgMS4wMjItLjUzIDEuNTM0LTEuNTg5IDEuNTM0SDcuMjgyYy0uNDc1IDAtLjg1OS0uMTQ2LTEuMTUyLS40MzgtLjI5MS0uMjU2LS40MzgtLjYyMS0uNDM4LTEuMDk2di0xLjU4OUgxLjAzNGMtMS4wMjIgMC0xLjUzNC0uNTEyLTEuNTM0LTEuNTM0VjE5LjcyYTcuMjcgNy4yNyAwIDAgMSAxLjI2MS00LjE2NmMuODAzLTEuMjA5IDEuOTIxLTIuMTc1IDMuMjMzLTIuNzkzLS40NjQtLjUyOC0uODE4LTEuMTQzLTEuMDQyLTEuODA5YTYuODggNi44OCAwIDAgMS0uMzMtMi4wODFjMC0uODc3LjE2NS0xLjY4LjQ5NC0yLjQxMWE2LjE3IDYuMTcgMCAwIDEgMS4zMTUtMS45NzNjLjU2OC0uNTczIDEuMjM3LTEuMDM3IDEuOTczLTEuMzY5YTYuMDYgNi4wNiAwIDAgMSAyLjQxMS0uNDkzYy4yNTYgMCAuNDkzLjAxOC43MTIuMDUzYTIuNjUgMi42NSAwIDAgMSAuNzEyLjExQTcuNDEgNy40MSAwIDAgMSAxMi45MjYuMzc3YzEuMTM0LS41ODUgMi4zOTQtLjg4NiAzLjY3LS44NzcgMS4wOTYgMCAyLjEyLjIwMiAzLjA2OC42MDNzMS43NzEuOTY4IDIuNDY1IDEuNjk5Yy42OTQuNjk0IDEuMjQzIDEuNTE1IDEuNjQ1IDIuNDY1LjQwMy45MTIuNjAzIDEuOTE4LjYwMyAzLjAxNC4wMDMgMS4xNTItLjIzOSAyLjI5MS0uNzEyIDMuMzQyLS40MjIgMS4wMDEtMS4wOCAxLjg4NS0xLjkxOCAyLjU3NnpNMTYuNTk0IDIuNjIzYy0xLjMxNSAwLTIuNDI4LjQ1Ni0zLjM0MiAxLjM3MS0uODc3Ljg3Ny0xLjMxNSAxLjk3My0xLjMxNSAzLjI4OHMuNDM4IDIuNDI4IDEuMzE1IDMuMzQyYy45MTIuODc3IDIuMDI3IDEuMzE1IDMuMzQyIDEuMzE1czIuNDExLS40MzggMy4yODgtMS4zMTVhNC41NCA0LjU0IDAgMCAwIDEuMzY5LTMuMzQyYzAtMS4zMTUtLjQ1Ni0yLjQxMS0xLjM2OC0zLjI4OC0uODc3LS45MTQtMS45NzQtMS4zNzEtMy4yODktMS4zNzF6TTguNjUxIDUuNzQ5Yy0uODQyIDAtMS41NzEuMzEtMi4xOTIuOTMxLS41ODQuNTg0LS44NzcgMS4zMTUtLjg3NyAyLjE5MmEzLjA5IDMuMDkgMCAwIDAgLjg3NyAyLjE5MiAzLjA5IDMuMDkgMCAwIDAgMi4xOTIuODc3aDEuNzUzYTcuOTggNy45OCAwIDAgMS0xLjE1LTIuMTM3IDcuNjMgNy42MyAwIDAgMS0uNDM4LTIuNTJ2LS43NzFhNC4wMSA0LjAxIDAgMCAxIC4xNjMtLjc2NmgtLjMyOHpNMi42MjMgMjEuMzExaDMuMjMzYy4zMy0yLjUyMSAxLjM2OS00LjYwMyAzLjEyMy02LjI0N0g3LjI4M2MtMS4zMTUgMC0yLjQzLjQ1Ni0zLjM0NCAxLjM2OS0uODc3Ljg3Ny0xLjMxNSAxLjk3NC0xLjMxNSAzLjI4OXptMjEuNzU0IDEuNTM0YTcuNCA3LjQgMCAwIDAtLjYwMy0zLjAxNGMtLjM4My0uOTIxLS45NDItMS43NTgtMS42NDUtMi40NjVhNy4yNiA3LjI2IDAgMCAwLTIuNDY1LTEuNjk5Yy0uOTcxLS40MDYtMi4wMTUtLjYxMS0zLjA2OC0uNjAzLTEuMDk2IDAtMi4xMTguMjAyLTMuMDY4LjYwMy0uOTEyLjQwMy0xLjczNi45NjgtMi40NjUgMS42OTlhNy42NyA3LjY3IDAgMCAwLTEuNjQ1IDIuNDY1IDcuNCA3LjQgMCAwIDAtLjYwMSAzLjAxNHYxLjUzNGgxNS41NjF6Ii8+JiN4YTs8L3N2Zz4=","url":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjUgLTAuNSAyOCAyOCIgaGVpZ2h0PSIyOCIgd2lkdGg9IjI4Ij4mI3hhOwkgIDxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+LnN0MCB7IHN0b3AtY29sb3I6IHJnYig5MSwgMTE1LCAxMzkpOyB9IC5zdDEgeyBzdG9wLWNvbG9yOiByZ2IoMzQsIDUzLCA3Mik7IH0gPC9zdHlsZT4mI3hhOwk8ZGVmcz4mI3hhOwkJPGxpbmVhckdyYWRpZW50IGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiB5Mj0iMjUuMzA5IiB4Mj0iMjMuNDU0IiB5MT0iMy40NzQiIHgxPSIyLjAzOSIgaWQ9IkEiPiYjeGE7CQkJPHN0b3AgY2xhc3M9InN0MCIvPiYjeGE7CQkJPHN0b3AgY2xhc3M9InN0MSIgb2Zmc2V0PSIxIi8+JiN4YTsJCTwvbGluZWFyR3JhZGllbnQ+JiN4YTsJPC9kZWZzPiYjeGE7CTxwYXRoIGZpbGw9InVybCgjQSkiIGQ9Ik0yMS43NDcgMTMuMmExMS4zNSAxMS4zNSAwIDAgMSA0LjE2NCAzLjk0NWMxLjA1OSAxLjY4IDEuNTg5IDMuNTc5IDEuNTg5IDUuNjk5djMuMTIzYzAgMS4wMjItLjUzIDEuNTM0LTEuNTg5IDEuNTM0SDcuMjgyYy0uNDc1IDAtLjg1OS0uMTQ2LTEuMTUyLS40MzgtLjI5MS0uMjU2LS40MzgtLjYyMS0uNDM4LTEuMDk2di0xLjU4OUgxLjAzNGMtMS4wMjIgMC0xLjUzNC0uNTEyLTEuNTM0LTEuNTM0VjE5LjcyYTcuMjcgNy4yNyAwIDAgMSAxLjI2MS00LjE2NmMuODAzLTEuMjA5IDEuOTIxLTIuMTc1IDMuMjMzLTIuNzkzLS40NjQtLjUyOC0uODE4LTEuMTQzLTEuMDQyLTEuODA5YTYuODggNi44OCAwIDAgMS0uMzMtMi4wODFjMC0uODc3LjE2NS0xLjY4LjQ5NC0yLjQxMWE2LjE3IDYuMTcgMCAwIDEgMS4zMTUtMS45NzNjLjU2OC0uNTczIDEuMjM3LTEuMDM3IDEuOTczLTEuMzY5YTYuMDYgNi4wNiAwIDAgMSAyLjQxMS0uNDkzYy4yNTYgMCAuNDkzLjAxOC43MTIuMDUzYTIuNjUgMi42NSAwIDAgMSAuNzEyLjExQTcuNDEgNy40MSAwIDAgMSAxMi45MjYuMzc3YzEuMTM0LS41ODUgMi4zOTQtLjg4NiAzLjY3LS44NzcgMS4wOTYgMCAyLjEyLjIwMiAzLjA2OC42MDNzMS43NzEuOTY4IDIuNDY1IDEuNjk5Yy42OTQuNjk0IDEuMjQzIDEuNTE1IDEuNjQ1IDIuNDY1LjQwMy45MTIuNjAzIDEuOTE4LjYwMyAzLjAxNC4wMDMgMS4xNTItLjIzOSAyLjI5MS0uNzEyIDMuMzQyLS40MjIgMS4wMDEtMS4wOCAxLjg4NS0xLjkxOCAyLjU3NnpNMTYuNTk0IDIuNjIzYy0xLjMxNSAwLTIuNDI4LjQ1Ni0zLjM0MiAxLjM3MS0uODc3Ljg3Ny0xLjMxNSAxLjk3My0xLjMxNSAzLjI4OHMuNDM4IDIuNDI4IDEuMzE1IDMuMzQyYy45MTIuODc3IDIuMDI3IDEuMzE1IDMuMzQyIDEuMzE1czIuNDExLS40MzggMy4yODgtMS4zMTVhNC41NCA0LjU0IDAgMCAwIDEuMzY5LTMuMzQyYzAtMS4zMTUtLjQ1Ni0yLjQxMS0xLjM2OC0zLjI4OC0uODc3LS45MTQtMS45NzQtMS4zNzEtMy4yODktMS4zNzF6TTguNjUxIDUuNzQ5Yy0uODQyIDAtMS41NzEuMzEtMi4xOTIuOTMxLS41ODQuNTg0LS44NzcgMS4zMTUtLjg3NyAyLjE5MmEzLjA5IDMuMDkgMCAwIDAgLjg3NyAyLjE5MiAzLjA5IDMuMDkgMCAwIDAgMi4xOTIuODc3aDEuNzUzYTcuOTggNy45OCAwIDAgMS0xLjE1LTIuMTM3IDcuNjMgNy42MyAwIDAgMS0uNDM4LTIuNTJ2LS43NzFhNC4wMSA0LjAxIDAgMCAxIC4xNjMtLjc2NmgtLjMyOHpNMi42MjMgMjEuMzExaDMuMjMzYy4zMy0yLjUyMSAxLjM2OS00LjYwMyAzLjEyMy02LjI0N0g3LjI4M2MtMS4zMTUgMC0yLjQzLjQ1Ni0zLjM0NCAxLjM2OS0uODc3Ljg3Ny0xLjMxNSAxLjk3NC0xLjMxNSAzLjI4OXptMjEuNzU0IDEuNTM0YTcuNCA3LjQgMCAwIDAtLjYwMy0zLjAxNGMtLjM4My0uOTIxLS45NDItMS43NTgtMS42NDUtMi40NjVhNy4yNiA3LjI2IDAgMCAwLTIuNDY1LTEuNjk5Yy0uOTcxLS40MDYtMi4wMTUtLjYxMS0zLjA2OC0uNjAzLTEuMDk2IDAtMi4xMTguMjAyLTMuMDY4LjYwMy0uOTEyLjQwMy0xLjczNi45NjgtMi40NjUgMS42OTlhNy42NyA3LjY3IDAgMCAwLTEuNjQ1IDIuNDY1IDcuNCA3LjQgMCAwIDAtLjYwMSAzLjAxNHYxLjUzNGgxNS41NjF6Ii8+JiN4YTs8L3N2Zz4=","sourceSize":true,"captionBelow":true};
const sapEssentialsComposites=new Map([
 ["SAP Essentials: SAP On-Premise Solution Box",{name:"SAP On-Premise Solution Box",width:200,height:70,parts:[
  [0,0,200,70,"","#ffffff","#0070F2","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":2,"radius":10}],
  [15,20,28,30,"SAP On-Premise\nSolutions","none","none","#000000",16,true,true,false,null,true,15,{"font":"Arial","strokeWidth":1,"wrap":true,"image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjUgLTAuNSAyNi4wODQgMjgiIGhlaWdodD0iMjgiIHdpZHRoPSIyNi4wODQiPiYjeGE7CSAgPHN0eWxlIHR5cGU9InRleHQvY3NzIj4uc3QwIHsgc3RvcC1jb2xvcjogcmdiKDM1LCAxNDksIDI1NSk7IH0gLnN0MSB7IHN0b3AtY29sb3I6IHJnYigwLCA4NywgMjEwKTsgfSA8L3N0eWxlPiYjeGE7CTxkZWZzPiYjeGE7CQk8bGluZWFyR3JhZGllbnQgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHkyPSIyMy43OTIiIHgyPSIyMy4yNTYiIHkxPSIzLjQ3NCIgeDE9IjEuODY1IiBpZD0iQSI+JiN4YTsJCQk8c3RvcCBjbGFzcz0ic3QwIi8+JiN4YTsJCQk8c3RvcCBjbGFzcz0ic3QxIiBvZmZzZXQ9IjEiLz4mI3hhOwkJPC9saW5lYXJHcmFkaWVudD4mI3hhOwk8L2RlZnM+JiN4YTsJPHBhdGggZmlsbD0idXJsKCNBKSIgZD0iTTI0LjEwNCA4LjEwMmE0Ljk3IDQuOTcgMCAwIDEgMS4wNDIgMS41MzRjLjI5MS41NDkuNDM4IDEuMTUyLjQzOCAxLjgxdjExLjcyNWMwIDEuMjQxLS40MjEgMi4yNjUtMS4yNjIgMy4wNjgtLjgzOC44NDItMS44OCAxLjI2MS0zLjEyMSAxLjI2MUgzLjgyN2E0LjE4IDQuMTggMCAwIDEtMy4wNjgtMS4yNjFDLS4wODEgMjUuNDM2LS41IDI0LjQxMi0uNSAyMy4xNzFWMTEuNDQ0YzAtMS4zODcuNDkxLTIuNTAyIDEuNDc4LTMuMzQyTDkuNjM4LjU5NkE0LjUgNC41IDAgMCAxIDEyLjU5NC0uNSA0LjA5IDQuMDkgMCAwIDEgMTUuNDQ0LjU5NnptLTkuMzcgNy44MzZIMTAuMzV2OC43MTNoNC4zODR6bTcuNzgyLTQuNDk0YzAtLjQ3My0uMTQ3LS44NTktLjQzOC0xLjE1bC04LjY1OC03LjUwNmMtLjYyMS0uNDczLTEuMjYxLS40NzMtMS45MTggMGwtOC42NTUgNy41MDZjLS4yOTMuMjkzLS40MzguNjc3LS40MzggMS4xNTJ2MTEuNzI1YzAgLjQzOC4xMjguODAzLjM4NCAxLjA5NmExLjUzIDEuNTMgMCAwIDAgMS4wNC4zODRoMy42MTd2LTguNzEzYzAtLjgwMy4yNzQtMS40OC44MjEtMi4wMjcuNTg2LS41ODYgMS4yOC0uODc3IDIuMDgzLS44NzdoNC4zODRhMi42NiAyLjY2IDAgMCAxIDIuMDI3Ljg3N2MuNTQ5LjU0Ny44MjIgMS4yMjQuODIyIDIuMDI3djguNzEzaDMuNjE3Yy40MzggMCAuNzg0LS4xMjggMS4wNC0uMzg0LjE0NC0uMTQzLjI1Ny0uMzE0LjMzMy0uNTAzcy4xMTEtLjM5LjEwNi0uNTkzeiIvPiYjeGE7PC9zdmc+","labelOutside":true}],
 ]}],
 ["SAP Essentials: 3rd Party API's",{name:"3rd Party API's",width:150,height:70,parts:[
  [0,0,150,70,"","#ffffff","#0070F2","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":2,"radius":10}],
  [10,5,28,18,"","none","none",null,12,false,false,false,null,false,2,{"image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjUgLTAuNSAyOCAxOC40MTIiIGhlaWdodD0iMTguNDEyIiB3aWR0aD0iMjgiPiYjeGE7CSAgPHN0eWxlIHR5cGU9InRleHQvY3NzIj4uc3QwIHsgc3RvcC1jb2xvcjogcmdiKDM1LCAxNDksIDI1NSk7IH0gLnN0MSB7IHN0b3AtY29sb3I6IHJnYigwLCA4NywgMjEwKTsgfSA8L3N0eWxlPiYjeGE7CTxkZWZzPiYjeGE7CQk8bGluZWFyR3JhZGllbnQgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHkyPSIyMi4wMDgiIHgyPSIxNC44NjkiIHkxPSIyLjExMyIgeDE9IjIuMDM5IiBpZD0iQSI+JiN4YTsJCQk8c3RvcCBjbGFzcz0ic3QwIi8+JiN4YTsJCQk8c3RvcCBjbGFzcz0ic3QxIiBvZmZzZXQ9IjEiLz4mI3hhOwkJPC9saW5lYXJHcmFkaWVudD4mI3hhOwk8L2RlZnM+JiN4YTsJPHBhdGggZmlsbD0idXJsKCNBKSIgZD0iTTUuOTAzIDYuMDQ3QzYuNDM0IDIuMzQ1IDkuNjE5LS41IDEzLjQ2Ny0uNWMyLjgwMSAwIDUuMjQ3IDEuNTA2IDYuNTc3IDMuNzQ5aC4xMjRjNC4wNDkgMCA3LjMzMSAzLjI4MiA3LjMzMSA3LjMzMXMtMy4yODIgNy4zMzEtNy4zMzEgNy4zMzFoLTQuMDU0Yy0uMDg3IDAtLjE3My0uMDAyLS4yNTktLjAwNS0uMDc4LjAwMy0uMTU1LjAwNS0uMjMzLjAwNUg1LjQzMmMtMy4yNzYgMC01LjkzMi0yLjY1Ni01LjkzMi01LjkzMnMyLjY1Ni01LjkzMiA1LjkzMi01LjkzMnpNMTMuNDY3IDIuM2MtMi42NzQgMC00Ljg0MiAyLjE2OC00Ljg0MiA0Ljg0MmE0Ljk0IDQuOTQgMCAwIDAgLjAwNi4yMzggMS40IDEuNCAwIDAgMS0xLjM5OCAxLjQ2N2gtMS44Yy0xLjczIDAtMy4xMzIgMS40MDItMy4xMzIgMy4xMzJzMS40MDIgMy4xMzIgMy4xMzIgMy4xMzJoMTAuMTlhMy4xNCAzLjE0IDAgMCAwIC4xNi0uMDA0IDEuMzkgMS4zOSAwIDAgMSAuMTMxIDBjLjA2Ny4wMDMuMTM0LjAwNC4yMDIuMDA0aDQuMDU0YTQuNTMgNC41MyAwIDEgMCAwLTkuMDYyaC0uOTc3YTEuNCAxLjQgMCAwIDEtMS4yODMtLjg0QzE3LjE2MSAzLjQ5NCAxNS40NTIgMi4zIDEzLjQ2NyAyLjN6IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz4mI3hhOzwvc3ZnPg"}],
  [10,23,140,44,"3rd Party APIs &\nApplications","none","none","#000000",16,true,true,false,null,true,2,{"font":"Arial","wrap":true,"vertical":"top","top":0}],
 ]}],
 ["SAP Essentials: SAP Cloud Solutions",{name:"SAP Cloud Solutions",width:200,height:70,parts:[
  [0,0,200,70,"","#ffffff","#0070F2","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":2,"radius":10}],
  [15,24,34,22,"SAP Cloud\nSolutions","none","none","#000000",16,true,true,false,null,true,15,{"font":"Arial","strokeWidth":1,"wrap":true,"image":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjUgLTAuNSAyOCAxOC40MTIiIGhlaWdodD0iMTguNDEyIiB3aWR0aD0iMjgiPiYjeGE7CSAgPHN0eWxlIHR5cGU9InRleHQvY3NzIj4uc3QwIHsgc3RvcC1jb2xvcjogcmdiKDM1LCAxNDksIDI1NSk7IH0gLnN0MSB7IHN0b3AtY29sb3I6IHJnYigwLCA4NywgMjEwKTsgfSA8L3N0eWxlPiYjeGE7CTxkZWZzPiYjeGE7CQk8bGluZWFyR3JhZGllbnQgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHkyPSIyMi4wMDgiIHgyPSIxNC44NjkiIHkxPSIyLjExMyIgeDE9IjIuMDM5IiBpZD0iQSI+JiN4YTsJCQk8c3RvcCBjbGFzcz0ic3QwIi8+JiN4YTsJCQk8c3RvcCBjbGFzcz0ic3QxIiBvZmZzZXQ9IjEiLz4mI3hhOwkJPC9saW5lYXJHcmFkaWVudD4mI3hhOwk8L2RlZnM+JiN4YTsJPHBhdGggZmlsbD0idXJsKCNBKSIgZD0iTTUuOTAzIDYuMDQ3QzYuNDM0IDIuMzQ1IDkuNjE5LS41IDEzLjQ2Ny0uNWMyLjgwMSAwIDUuMjQ3IDEuNTA2IDYuNTc3IDMuNzQ5aC4xMjRjNC4wNDkgMCA3LjMzMSAzLjI4MiA3LjMzMSA3LjMzMXMtMy4yODIgNy4zMzEtNy4zMzEgNy4zMzFoLTQuMDU0Yy0uMDg3IDAtLjE3My0uMDAyLS4yNTktLjAwNS0uMDc4LjAwMy0uMTU1LjAwNS0uMjMzLjAwNUg1LjQzMmMtMy4yNzYgMC01LjkzMi0yLjY1Ni01LjkzMi01LjkzMnMyLjY1Ni01LjkzMiA1LjkzMi01LjkzMnpNMTMuNDY3IDIuM2MtMi42NzQgMC00Ljg0MiAyLjE2OC00Ljg0MiA0Ljg0MmE0Ljk0IDQuOTQgMCAwIDAgLjAwNi4yMzggMS40IDEuNCAwIDAgMS0xLjM5OCAxLjQ2N2gtMS44Yy0xLjczIDAtMy4xMzIgMS40MDItMy4xMzIgMy4xMzJzMS40MDIgMy4xMzIgMy4xMzIgMy4xMzJoMTAuMTlhMy4xNCAzLjE0IDAgMCAwIC4xNi0uMDA0IDEuMzkgMS4zOSAwIDAgMSAuMTMxIDBjLjA2Ny4wMDMuMTM0LjAwNC4yMDIuMDA0aDQuMDU0YTQuNTMgNC41MyAwIDEgMCAwLTkuMDYyaC0uOTc3YTEuNCAxLjQgMCAwIDEtMS4yODMtLjg0QzE3LjE2MSAzLjQ5NCAxNS40NTIgMi4zIDEzLjQ2NyAyLjN6IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz4mI3hhOzwvc3ZnPg","labelOutside":true}],
 ]}],
 ["SAP Essentials: BTP Base Layer",{name:"BTP Base Layer",width:290,height:250,parts:[
  [0,0,290,250,"","#EBF8FF","#0070F2","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1.5,"radius":16,"wrap":true}],
  [20,20,37,19,"BTP","none","none","#002A86",16,true,true,false,null,true,0,{"font":"Arial","strokeWidth":1,"image":"https://raw.githubusercontent.com/jgraph/drawio/v31.4.2/src/main/webapp/img/lib/sap/SAP_Logo.svg","labelOutside":true}],
 ]}],
 ["SAP Essentials: 3rd Party Layer",{name:"3rd Party Layer",width:390,height:440,parts:[
  [0,0,390,440,"Big Title (L0)","#F5F6F7","#475E75","#000000",16,true,true,true,null,true,20,{"font":"Arial","strokeWidth":1.5,"radius":12,"vertical":"top","top":10,"wrap":true}],
  [20,55,350,365,"","#ffffff","#475E75","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1.5,"radius":12,"wrap":true}],
 ]}],
]);
const libraryImageEntries=new Map([[sapEssentialsImage,sapEssentialsArtwork]]);
const gcpNetworkingIconsStencils=gcpNetworkingIconsArtwork.map((entry,index)=>{
 const kind="GCP Icons / Networking"+': '+(index+1)+' '+entry.name;
 libraryImageEntries.set(kind,{...entry,url:entry.image,captionBelow:true,alwaysCaption:true,sourceSize:true,
  captionStyle:{'Background Color':'#ffffff'}});
 return kind;
});
const gcp2NetworkingIconsStencils=gcp2NetworkingIconsArtwork.map((entry,index)=>{
 const kind="GCP Icons / Networking (GCP2)"+': '+(index+1)+' '+entry.name;
 libraryImageEntries.set(kind,{...entry,url:entry.image,captionBelow:true,alwaysCaption:true,sourceSize:true,
  captionStyle:{Size:11,Bold:true,'Font Color':'#999999'}});
 return kind;
});
const gcp2OperationsIconsStencils=gcp2OperationsIconsArtwork.map((entry,index)=>{
 const kind="GCP Icons / Operations"+': '+(index+1)+' '+entry.name;
 libraryImageEntries.set(kind,{...entry,url:entry.image,captionBelow:true,alwaysCaption:true,sourceSize:true,
  captionStyle:{Size:11,Bold:true,'Font Color':'#999999'}});
 return kind;
});
const gcp2AnalyticsIconsStencils=gcp2AnalyticsIconsArtwork.map((entry,index)=>{
 const kind="GCP Icons / Analytics"+': '+(index+1)+' '+entry.name;
 libraryImageEntries.set(kind,{...entry,url:entry.image,captionBelow:true,alwaysCaption:true,sourceSize:true,
  captionStyle:{Size:11,Bold:true,'Font Color':'#999999'}});
 return kind;
});
const gcp2ServerlessIconsStencils=gcp2ServerlessIconsArtwork.map((entry,index)=>{
 const kind="GCP Icons / Serverless"+': '+(index+1)+' '+entry.name;
 libraryImageEntries.set(kind,{...entry,url:entry.image,captionBelow:true,alwaysCaption:true,sourceSize:true,
  captionStyle:{Size:11,Bold:true,'Font Color':'#999999'}});
 return kind;
});
const gcpComputeIconsStencils=gcpComputeIconsArtwork.map((entry,index)=>{
 const kind="GCP Icons / Compute"+': '+(index+1)+' '+entry.name;
 libraryImageEntries.set(kind,{...entry,url:entry.image,captionBelow:true,alwaysCaption:true,sourceSize:true,
  captionStyle:{'Background Color':'#ffffff'}});
 return kind;
});
const gcp2ComputeIconsStencils=gcp2ComputeIconsArtwork.map((entry,index)=>{
 const kind="GCP Icons / Compute (GCP2)"+': '+(index+1)+' '+entry.name;
 libraryImageEntries.set(kind,{...entry,url:entry.image,captionBelow:true,alwaysCaption:true,sourceSize:true,
  captionStyle:{Size:11,Bold:true,'Font Color':'#999999'}});
 return kind;
});
const gcpAiIconsStencils=gcpAiIconsArtwork.map((entry,index)=>{
 const kind="GCP Icons / AI and Machine Learning"+': '+(index+1)+' '+entry.name;
 libraryImageEntries.set(kind,{...entry,url:entry.image,captionBelow:true,alwaysCaption:true,sourceSize:true,
  captionStyle:{'Background Color':'#ffffff'}});
 return kind;
});
const gcp2AiIconsStencils=gcp2AiIconsArtwork.map((entry,index)=>{
 const kind="GCP Icons / AI and Machine Learning (GCP2)"+': '+(index+1)+' '+entry.name;
 libraryImageEntries.set(kind,{...entry,url:entry.image,captionBelow:true,alwaysCaption:true,sourceSize:true,
  captionStyle:{Size:11,Bold:true,'Font Color':'#999999'}});
 return kind;
});
const dynamics365SubAppStencils=dynamics365SubAppArtwork.map(([id,name,tags,width,height,points,image])=>{
 const kind='Dynamics365 / Sub App: '+id;
 libraryImageEntries.set(kind,{name,tags,width,height,points,image,url:image,captionBelow:true,alwaysCaption:true,sourceSize:true});
 return kind;
});
const dynamics365ProductFamilyStencils=dynamics365ProductFamilyArtwork.map(([id,name,tags,width,height,points,image])=>{
 const kind='Dynamics365 / Product Family: '+id;
 libraryImageEntries.set(kind,{name,tags,width,height,points,image,url:image,captionBelow:true,alwaysCaption:true,sourceSize:true});
 return kind;
});
const dynamics365MixedRealityStencils=dynamics365MixedRealityArtwork.map(([id,name,tags,width,height,points,image])=>{
 const kind='Dynamics365 / Mixed Reality: '+id;
 libraryImageEntries.set(kind,{name,tags,width,height,points,image,url:image,captionBelow:true,alwaysCaption:true,sourceSize:true});
 return kind;
});
const dynamics365AppStencils=dynamics365AppArtwork.map(([id,name,tags,width,height,points,image])=>{
 const kind='Dynamics365 / App: '+id;
 libraryImageEntries.set(kind,{name,tags,width,height,points,image,url:image,captionBelow:true,alwaysCaption:true,sourceSize:true});
 return kind;
});
for(const [kind,entry] of cumulusStencils){
 if(!entry.image)continue;
 const points=entry.style.points?JSON.parse(entry.style.points).map(([x,y])=>[x,y]):undefined;
 libraryImageEntries.set(kind,{...entry,url:entry.image,points,sourceSize:true,captionBelow:entry.style.verticalLabelPosition!=='middle',alwaysCaption:true});
}
function registerAlliedTelesis(menu,artwork){
 return artwork.map(([id,name,tags,width,height,points,image])=>{
  const key='Allied Telesis / '+menu+': '+id;
  libraryImageEntries.set(key,{name,tags,width,height,points,image,url:image,captionBelow:true,alwaysCaption:true});
  return key;
 });
}
const alliedTelesisBuildings=registerAlliedTelesis('Buildings',alliedTelesisBuildingsArtwork);
const alliedTelesisTerminals=registerAlliedTelesis('Computer and Terminals',alliedTelesisTerminalsArtwork);
const alliedTelesisMedia=registerAlliedTelesis('Media Converters',alliedTelesisMediaArtwork);
const alliedTelesisSecurity=registerAlliedTelesis('Security',alliedTelesisSecurityArtwork);
const alliedTelesisStorage=registerAlliedTelesis('Storage',alliedTelesisStorageArtwork);
const alliedTelesisSwitch=registerAlliedTelesis('Switch',alliedTelesisSwitchArtwork);
const alliedTelesisWireless=registerAlliedTelesis('Wireless',alliedTelesisWirelessArtwork);
// Draw.io v31.4.2 Sidebar-SAP.js User and Client.
// Draw.io v31.4.2 Sidebar-SAP.js Legend and Diagram Title.
// Draw.io v31.4.2 Sidebar-SAP.js Legend Short.
const sapLegendShort='SAP Essentials: Legend Short';
const sapLegendShortTemplate={name:'Legend Short',width:180,height:110,parts:[
 [0,0,180,110,'Legend','#F5F6F7','none','#000000',12,true,true,false,null,true,8,{font:'Helvetica, Arial',vertical:'top',top:5}],
 [15,45,65,10,'','none','#0070F2',null,10,false,false,false,'line',false,2,{strokeWidth:1.5}],
 [15,70,65,0,'','none','#188918',null,10,false,false,false,'sap-legend-arrow',false,2,{dash:'4.5 4.5'}],
 [15,90,65,0,'','none','#475E75',null,10,false,false,false,'sap-legend-arrow',false,2],
 ...[['SAP',40],['Authentication',60],['Data Flow',80]].map(([text,y])=>
  [90,y,90,20,text,'none','none','#556B82',10,true,false,false,null,true,2,{font:'Helvetica, Arial'}]),
]};
const sapLegend='SAP Essentials: Legend';
const sapDiagramTitle='SAP Essentials: Diagram Title';
const sapLegendTemplate={name:'Legend',width:340,height:125,parts:[
 [0,0,340,125,'Legend','#F5F6F7','none','#000000',12,true,true,false,null,true,8,{font:'Helvetica, Arial',vertical:'top',top:5}],
 [15,45,65,10,'','none','#0070F2',null,10,false,false,false,'line',false,2,{strokeWidth:1.5}],
 [15,65,65,10,'','none','#475E75',null,10,false,false,false,'line',false,2,{strokeWidth:1.5}],
 [15,83.25,60,16,'API','#ffffff','#0070f3','#0A74F3',10,false,true,true,null,true,2,{font:'Helvetica, Arial',radius:8,strokeWidth:1.5}],
 ...[['SAP',90,40],['Non-SAP',90,60],['Interface',90,80],['Trust',240,40],['Authentication',240,60],['Data Flow',240,80]].map(([text,x,y])=>
  [x,y,90,20,text,'none','none','#556B82',10,true,false,false,null,true,2,{font:'Helvetica, Arial'}]),
 ...[[50,'#CB00DC'],[70,'#188918'],[90,'#475E75']].map(([y,color])=>
  [190,y,40,0,'','none',color,null,10,false,false,false,'sap-legend-arrow',false,2]),
]};
const sapDiagramTitleTemplate={name:'Diagram Title',width:120,height:30,parts:[
 [0,0,120,30,'Diagram Title','none','none','#0070F2',16,true,true,false,null,true,2,{font:'Helvetica, Arial'}],
]};
const sapUserAndClient='SAP Essentials: User and Client';
const sapUserClientNodes=[
 ['SAP Essentials: End User','End User',28,28,0,"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjUgLTAuNSAyOCAyOCIgaGVpZ2h0PSIyOCIgd2lkdGg9IjI4Ij4mI3hhOwkgIDxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+LnN0MCB7IHN0b3AtY29sb3I6IHJnYig5MSwgMTE1LCAxMzkpOyB9IC5zdDEgeyBzdG9wLWNvbG9yOiByZ2IoMzQsIDUzLCA3Mik7IH0gPC9zdHlsZT4mI3hhOwk8ZGVmcz4mI3hhOwkJPGxpbmVhckdyYWRpZW50IGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiB5Mj0iMjUuMzA5IiB4Mj0iMjMuNDU0IiB5MT0iMy40NzQiIHgxPSIyLjAzOSIgaWQ9IkEiPiYjeGE7CQkJPHN0b3AgY2xhc3M9InN0MCIvPiYjeGE7CQkJPHN0b3AgY2xhc3M9InN0MSIgb2Zmc2V0PSIxIi8+JiN4YTsJCTwvbGluZWFyR3JhZGllbnQ+JiN4YTsJPC9kZWZzPiYjeGE7CTxwYXRoIGZpbGw9InVybCgjQSkiIGQ9Ik0tLjUgMTMuNDcyYzAtMS45My4zNzEtMy43MyAxLjExMy01LjQuNzQyLTEuNzA3IDEuNzQ0LTMuMTkyIDMuMDA2LTQuNDUzUzYuMzY1IDEuMzU2IDguMDczLjYxMyAxMS41OTgtLjUgMTMuNTI4LS41czMuNzMuMzcxIDUuNCAxLjExM2MxLjcwNy43NDIgMy4xOTIgMS43NDQgNC40NTMgMy4wMDZzMi4yNjQgMi43NDYgMy4wMDYgNC40NTNjLjc0MiAxLjY3IDEuMTEzIDMuNDcgMS4xMTMgNS40cy0uMzcxIDMuNzQ4LTEuMTEzIDUuNDU1LTEuNzQ0IDMuMTkyLTMuMDA2IDQuNDUzYTE0LjI4IDE0LjI4IDAgMCAxLTQuNDUzIDMuMDA2Yy0xLjY3Ljc0Mi0zLjQ3IDEuMTEzLTUuNCAxLjExM3MtMy43NDgtLjM3MS01LjQ1NS0xLjExM2ExNC4yOCAxNC4yOCAwIDAgMS00LjQ1My0zLjAwNiAxNC4yOCAxNC4yOCAwIDAgMS0zLjAwNi00LjQ1M0MtLjEyOSAxNy4yMi0uNSAxNS40MDItLjUgMTMuNDcyem0xNi44MTEgNC4yMzFhNi42NSA2LjY1IDAgMCAxIDMuMjg0LjgzNWMxLjAwMi41MiAxLjgxOCAxLjI0MyAyLjQ0OSAyLjE3MWExMC4xNCAxMC4xNCAwIDAgMCAxLjk0OC0zLjI4NGMuNDgyLTEuMjI1LjcyNC0yLjU0Mi43MjQtMy45NTIgMC0xLjU1OS0uMjk3LTMuMDA2LS44OTEtNC4zNDItLjU5NC0xLjM3My0xLjM5Mi0yLjU2MS0yLjM5NC0zLjU2M3MtMi4xOS0xLjgtMy41NjMtMi4zOTRjLTEuMzM2LS41OTQtMi43ODMtLjg5MS00LjM0Mi0uODkxcy0zLjAyNC4yOTctNC4zOTguODkxYy0xLjMzNi41OTQtMi41MjQgMS4zOTItMy41NjMgMi4zOTRBMTEuMzUgMTEuMzUgMCAwIDAgMy4xNzQgOS4xM2MtLjU5NCAxLjMzNi0uODkxIDIuNzgzLS44OTEgNC4zNDIgMCAxLjQxLjIyMyAyLjcyOC42NjggMy45NTIuNDgyIDEuMjI1IDEuMTUgMi4zMTkgMi4wMDQgMy4yODQuNjMxLS45MjggMS40NDctMS42NTEgMi40NDktMi4xNzFhNi42NSA2LjY1IDAgMCAxIDMuMjg0LS44MzV6bTIuNzgzLTcuMDE0YTUuNjggNS42OCAwIDAgMS0uNDQ1IDIuMjI3IDUuODcgNS44NyAwIDAgMS0xLjIyNSAxLjc4MWMtLjQ4Mi40ODItMS4wNTguODcyLTEuNzI2IDEuMTY5cy0xLjM5Mi40NDUtMi4xNzEuNDQ1YTUuNjggNS42OCAwIDAgMS0yLjIyNy0uNDQ1IDYuNDQgNi40NCAwIDAgMS0xLjc4MS0xLjE2OSA2LjQ0IDYuNDQgMCAwIDEtMS4xNjktMS43ODEgNS42OCA1LjY4IDAgMCAxLS40NDUtMi4yMjdjMC0uNzc5LjE0OC0xLjUwMy40NDUtMi4xNzFBNi40NCA2LjQ0IDAgMCAxIDkuNTIgNi43MzdhNS44NyA1Ljg3IDAgMCAxIDEuNzgxLTEuMjI1IDUuNjggNS42OCAwIDAgMSAyLjIyNy0uNDQ1Yy43NzkgMCAxLjUwMy4xNDggMi4xNzEuNDQ1czEuMjQzLjcwNSAxLjcyNiAxLjIyNWE1Ljg3IDUuODcgMCAwIDEgMS4yMjUgMS43ODFjLjI5Ny42NjguNDQ1IDEuMzkyLjQ0NSAyLjE3MXptLTIuNzgzIDBjMC0uNzc5LS4yNzgtMS40MjktLjgzNS0xLjk0OC0uNTU3LS41NTctMS4yMDYtLjgzNS0xLjk0OC0uODM1YTIuNzMgMi43MyAwIDAgMC0yLjAwNC44MzVjLS41NTcuNTItLjgzNSAxLjE2OS0uODM1IDEuOTQ4YTIuNzMgMi43MyAwIDAgMCAuODM1IDIuMDA0Yy41NTcuNTIgMS4yMjUuNzc5IDIuMDA0Ljc3OS43NDIgMCAxLjM5Mi0uMjYgMS45NDgtLjc3OWEyLjczIDIuNzMgMCAwIDAgLjgzNS0yLjAwNHpNNy4wNzEgMjIuNjU3Yy44OTEuNjMxIDEuODc0IDEuMTMyIDIuOTUgMS41MDMgMS4xMTMuMzcxIDIuMjgyLjU1NyAzLjUwNy41NTcgMS4xODggMCAyLjMxOS0uMTg2IDMuMzk2LS41NTcgMS4xMTMtLjM3MSAyLjExNS0uODcyIDMuMDA2LTEuNTAzLS4zNzEtLjY2OC0uODkxLTEuMTg4LTEuNTU5LTEuNTU5LS42MzEtLjQwOC0xLjMxNy0uNjEyLTIuMDYtLjYxMmgtNS42MjJjLS43NDIgMC0xLjQ0Ny4yMDQtMi4xMTUuNjEyLS42MzEuMzcxLTEuMTMyLjg5MS0xLjUwMyAxLjU1OXoiLz4mI3hhOzwvc3ZnPg=="],
 ['SAP Essentials: Application Clients','Application\nClients\nMobile or Desktop',28,25,90,"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjUgLTAuNSAyOCAyMy4zNDMiIGhlaWdodD0iMjMuMzQzIiB3aWR0aD0iMjgiPiYjeGE7CSAgPHN0eWxlIHR5cGU9InRleHQvY3NzIj4uc3QwIHsgc3RvcC1jb2xvcjogcmdiKDkxLCAxMTUsIDEzOSk7IH0gLnN0MSB7IHN0b3AtY29sb3I6IHJnYigzNCwgNTMsIDcyKTsgfSA8L3N0eWxlPiYjeGE7CTxkZWZzPiYjeGE7CQk8bGluZWFyR3JhZGllbnQgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHkyPSIyNC4yMTciIHgyPSIxOS41NCIgeTE9IjIuODEzIiB4MT0iMi4wMzkiIGlkPSJBIj4mI3hhOwkJCTxzdG9wIGNsYXNzPSJzdDAiLz4mI3hhOwkJCTxzdG9wIGNsYXNzPSJzdDEiIG9mZnNldD0iMSIvPiYjeGE7CQk8L2xpbmVhckdyYWRpZW50PiYjeGE7CTwvZGVmcz4mI3hhOwk8cGF0aCBmaWxsPSJ1cmwoI0EpIiBkPSJNMTMuNTI3IDE4LjE4NnYyLjNoMS4xNWMuNzY4IDAgMS4xNS40MDMgMS4xNSAxLjIwNi4wMDQuMTUyLS4wMjIuMzA0LS4wNzkuNDQ1cy0uMTQxLjI3LS4yNDkuMzc3Yy0uMTgyLjIxNy0uNDU2LjMyOC0uODIyLjMyOEg3LjY2NGMtLjE1Mi4wMDQtLjMwMy0uMDIzLS40NDQtLjA4cy0uMjY5LS4xNDItLjM3Ni0uMjUtLjE5My0uMjM1LS4yNS0uMzc2LS4wODQtLjI5Mi0uMDgtLjQ0NGMwLS4zNjYuMTEtLjY1Ny4zMy0uODc3LjEwNy0uMTA4LjIzNS0uMTkzLjM3Ni0uMjVzLjI5Mi0uMDg0LjQ0NC0uMDhoMy41MDd2LTIuM0gzLjAwN2EzLjUzIDMuNTMgMCAwIDEtMi41MjEtLjk4NyAzLjUzIDMuNTMgMCAwIDEtLjk4NS0yLjUxOVYzLjAwOWMwLS45ODcuMzMtMS44MDkuOTg3LTIuNDY3LjMyNy0uMzM2LjcxOS0uNjAyIDEuMTUyLS43ODJzLjg5OS0uMjY4IDEuMzY4LS4yNmgxOC42ODNBMy4yNSAzLjI1IDAgMCAxIDI0LjE1Ni41NDJjLjY5NC42NTggMS4wNDEgMS40OCAxLjA0MSAyLjQ2NXYyLjM1NmMuMDA0LjE1Mi0uMDIyLjMwNC0uMDc5LjQ0NXMtLjE0MS4yNy0uMjQ5LjM3N2MtLjExNi4xMTItLjI1NC4xOTgtLjQwNC4yNTVzLS4zMTEuMDgyLS40NzIuMDc1Yy0uMTUyLjAwNC0uMzA0LS4wMjMtLjQ0NS0uMDhzLS4yNy0uMTQyLS4zNzctLjI1LS4xOTMtLjIzNi0uMjUtLjM3Ny0uMDg0LS4yOTMtLjA4LS40NDVWMy4wMDljMC0uNzY4LS4zODItMS4xNTItMS4xNS0xLjE1MkgzLjAwN2MtLjc2OCAwLTEuMTUuMzg0LTEuMTUgMS4xNXYxMS42NzJjMCAuNzY2LjM4MiAxLjE1IDEuMTUgMS4xNWgxMS42N2MuNzY4IDAgMS4xNS40MDMgMS4xNSAxLjIwNi4wMDQuMTUyLS4wMjMuMzAzLS4wNzkuNDQ0cy0uMTQxLjI2OS0uMjQ5LjM3NmMtLjE4Mi4yMTktLjQ1Ni4zMy0uODIyLjMzem0xMi44MjItOS4zN2MuNzY2IDAgMS4xNS40MDMgMS4xNSAxLjIwNnYxMS42N2MuMDA0LjE1Mi0uMDIzLjMwNC0uMDguNDQ1cy0uMTQyLjI3LS4yNS4zNzdjLS4xODIuMjE3LS40NTYuMzI4LS44MjIuMzI4aC03LjAxM2MtLjE1Mi4wMDQtLjMwMy0uMDIzLS40NDQtLjA4cy0uMjY5LS4xNDItLjM3Ni0uMjUtLjE5My0uMjM1LS4yNS0uMzc2LS4wODQtLjI5Mi0uMDgtLjQ0NHYtMTEuNjdjMC0uMzY2LjExLS42NTcuMzMtLjg3Ny4xMDctLjEwOC4yMzYtLjE5My4zNzctLjI1cy4yOTMtLjA4NC40NDUtLjA4em0tNS44MDkgMi4zNTZ2OC4xNjNoNC42NTd2LTguMTY0eiIvPiYjeGE7PC9zdmc+"],
];
for(const [kind,name,width,height,,image] of sapUserClientNodes){
 libraryImageEntries.set(kind,{name:name.replaceAll('\n',' '),width,height,image,url:image,captionBelow:true,sourceSize:true});
}
const sapComponentsUserClients='SAP Components: User and Application Clients';
const sapComponentsLegend='SAP Components: Legend';
const sapComponentsLegendRows=[50,70,90,110];
const sapAreaShapes=new Map([
 ['SAP Area: Blue area',{fill:'#EBF8FF',pattern:'Solid'}],
 ['SAP Area: Blue area dashed',{fill:'#EBF8FF',pattern:'Dashed',dash:'12 12'}],
 ['SAP Area: Blue area dotted',{fill:'#EBF8FF',pattern:'Dotted',dash:'1.5 3'}],
 ['SAP Area: Stacked blue area',{member:'SAP Area: Blue area'}],
 ['SAP Area: White area with blue outline',{fill:'#ffffff',pattern:'Solid'}],
 ['SAP Area: White area with dashed blue outline',{fill:'#ffffff',pattern:'Dashed',dash:'12 12'}],
 ['SAP Area: White area with dotted blue outline',{fill:'#ffffff',pattern:'Dotted',dash:'1.5 3'}],
 ['SAP Area: Stacked white area with blue outline',{member:'SAP Area: White area with blue outline'}],
 ['SAP Area: Gray area',{fill:'#F5F6F7',stroke:'#475E75',pattern:'Solid'}],
 ['SAP Area: Gray area dashed',{fill:'#F5F6F7',stroke:'#475E75',pattern:'Dashed',dash:'12 12'}],
 ['SAP Area: Gray area dotted',{fill:'#F5F6F7',stroke:'#475E75',pattern:'Dotted',dash:'1.5 3'}],
 ['SAP Area: Stacked gray area',{member:'SAP Area: Gray area'}],
 ['SAP Area: White area with slate outline',{fill:'#ffffff',stroke:'#475E75',pattern:'Solid'}],
 ['SAP Area: White area with dashed slate outline',{fill:'#ffffff',stroke:'#475E75',pattern:'Dashed',dash:'12 12'}],
 ['SAP Area: White area with dotted slate outline',{fill:'#ffffff',stroke:'#475E75',pattern:'Dotted',dash:'1.5 3'}],
 ['SAP Area: Stacked white area with slate outline',{member:'SAP Area: White area with slate outline'}],
 ...[
  ['Blue bar','#EBF8FF','#0070F2'],
  ['White bar with blue outline','#ffffff','#0070F2'],
  ['Gray bar','#F5F6F7','#475E75'],
  ['White bar with slate outline','#ffffff','#475E75'],
 ].map(([name,fill,stroke])=>['SAP Area: '+name,{fill,stroke,pattern:'Solid',width:111,height:20,radius:8}]),
 ...[
  ['White area with teal outline','#ffffff','#07838F'],
  ['Teal area','#DAFDF5','#07838F'],
  ['White area with violet outline','#ffffff','#5D36FF'],
  ['Violet area','#F1ECFF','#5D36FF'],
  ['Pink area','#FFF0FA','#CC00DC'],
  ['White area with magenta outline','#ffffff','#CC00DC'],
 ].flatMap(([name,fill,stroke])=>{
  const member='SAP Area: '+name;
  return [
   ['SAP Area: Stacked '+name.toLowerCase(),{member}],
   [member,{fill,stroke,pattern:'Solid'}],
   [member+' dashed',{fill,stroke,pattern:'Dashed',dash:'12 12'}],
   [member+' dotted',{fill,stroke,pattern:'Dotted',dash:'1.5 3'}],
  ];
 }),
]);
const sapAreaStackOffsets=[8,0];
const sapNumbers=new Map([
 ['Slate','#5b738b','#223548',7],
 ['Blue','#2395FF','#0057D2',8],
 ['Violet','#9B76FF','#470CED',1],
 ['Magenta','#F65AF2','#A100C2',1],
 ['Red','#FF5C77','#AA0808',1],
 ['Green','#5DC122','#256F3A',1],
 ['Orange','#FFB300','#C35500',1],
 ['Teal','#00CEAC','#07838F',1],
].flatMap(([color,fill,gradientColor,count])=>Array.from({length:count},(_,index)=>{
 const name=String(index+1);
 return ['SAP Number: '+color+' '+name,{name,fill,gradientColor}];
})));
let sapNumberGradientSequence=0;
const sapBrandText=new Map([
 'SAP Ariba','SAP Concur','SAP Fieldglass','SAP Signavio','SAP SuccessFactors',
 'SAP S/4HANA','SAP S/4HANA Cloud','SAP Customer Experience','SAP Business Network','SAP BTP',
].map(name=>[name+' (text only)',name]));
const sapBrandTextStyle={Font:'Helvetica',Size:16,Bold:true,Alignment:'Left','Font Color':'#1A2733','Word Wrap':false};
const sapComponentsNonSap='SAP Components: Non-SAP Content';
const sapComponentsNonSapPanel='SAP Components: Non-SAP Content panel';
const sapComponentsFrames=new Map([
 [sapComponentsNonSap,{panel:sapComponentsNonSapPanel,name:'Big Title (L0)',width:390,height:440,fill:'#F5F6F7',stroke:'#475E75',heading:true}],
 ['SAP Components: Teal nested frame',{panel:'SAP Components: Teal inner panel',name:'',width:350,height:290,fill:'#DAFDF5',stroke:'#07838F',heading:true}],
 ['SAP Components: Violet nested frame',{panel:'SAP Components: Violet inner panel',name:'',width:200,height:290,fill:'#F1ECFF',stroke:'#5D36FF'}],
]);
const sapComponentsFrameKinds=new Set([...sapComponentsFrames.keys(),...[...sapComponentsFrames.values()].map(frame=>frame.panel)]);
const sapComponentsBtp='SAP Components: BTP Basic Layer';
const sapComponentsBtpIcon='SAP Components: BTP logo';
const sapComponentsBtpImage='data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgdmVyc2lvbj0iMS4xIgogICB3aWR0aD0iMzcuNDA4NTAxIgogICBoZWlnaHQ9IjE4LjUwNjA5OCIKICAgdmlld0JveD0iLTAuNSAtMC41IDM3LjQwODUwMSAxOC41MDYwOTgiCiAgIGlkPSJzdmcxMTQiCiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM6c3ZnPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGRlZnMKICAgICBpZD0iZGVmczIiPgogICAgPGRlZnMKICAgICAgIGlkPSJkZWZzOTEiPgogICAgICA8bGluZWFyR3JhZGllbnQKICAgICAgICAgaWQ9ImIiCiAgICAgICAgIHgxPSI0MC4yNTc5OTkiCiAgICAgICAgIHkxPSIwIgogICAgICAgICB4Mj0iNDAuMjU3OTk5IgogICAgICAgICB5Mj0iMzkuODMyMDAxIgogICAgICAgICBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CiAgICAgICAgPHN0b3AKICAgICAgICAgICBvZmZzZXQ9IjAiCiAgICAgICAgICAgc3RvcC1jb2xvcj0iIzAwYjhmMSIKICAgICAgICAgICBpZD0ic3RvcDc4IiAvPgogICAgICAgIDxzdG9wCiAgICAgICAgICAgb2Zmc2V0PSIuMDE2IgogICAgICAgICAgIHN0b3AtY29sb3I9IiMwMGI1ZWYiCiAgICAgICAgICAgaWQ9InN0b3A4MCIgLz4KICAgICAgICA8c3RvcAogICAgICAgICAgIG9mZnNldD0iLjMwOCIKICAgICAgICAgICBzdG9wLWNvbG9yPSIjMGQ5MGQ4IgogICAgICAgICAgIGlkPSJzdG9wODIiIC8+CiAgICAgICAgPHN0b3AKICAgICAgICAgICBvZmZzZXQ9Ii41NzgiCiAgICAgICAgICAgc3RvcC1jb2xvcj0iIzE2NzVjOCIKICAgICAgICAgICBpZD0ic3RvcDg0IiAvPgogICAgICAgIDxzdG9wCiAgICAgICAgICAgb2Zmc2V0PSIuODE3IgogICAgICAgICAgIHN0b3AtY29sb3I9IiMxYzY0YmUiCiAgICAgICAgICAgaWQ9InN0b3A4NiIgLz4KICAgICAgICA8c3RvcAogICAgICAgICAgIG9mZnNldD0iMSIKICAgICAgICAgICBzdG9wLWNvbG9yPSIjMWU1ZmJiIgogICAgICAgICAgIGlkPSJzdG9wODgiIC8+CiAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgPC9kZWZzPgogIDxwb2x5bGluZQogICAgIHBvaW50cz0iMCAzOS44MzIgNDAuNjkyIDM5LjgzMiA4MC41MTcgMCAwIDAgMCAzOS44MzIiCiAgICAgZmlsbD0idXJsKCNiKSIKICAgICBmaWxsLXJ1bGU9ImV2ZW5vZGQiCiAgICAgaWQ9InBvbHlsaW5lOTMiCiAgICAgc3R5bGU9ImZvbnQtZmFtaWx5OmluaXRpYWw7ZmlsbDp1cmwoI2IpIgogICAgIHRyYW5zZm9ybT0ibWF0cml4KDAuNDY0NjAzNzYsMCwwLDAuNDY0NjAzNzYsLTAuNSwtMC41KSIgLz4KICA8cGF0aAogICAgIGQ9Im0gMjEuNjk5Njk3LDIuOTc5NDE3NiAtMy42ODE5ODUsLTAuMDAyMzIgViAxMS43MzI1NTMgTCAxNC44MDA3OTYsMi45NzcwOTQ1IEggMTEuNjExMjkxIEwgOC44NjQ1NTM0LDEwLjI5ODc4NSBDIDguNTcxODUzLDguNDUyOTE0NSA2LjY2MjMzMTYsNy44MTU0NzgxIDUuMTU5ODAzLDcuMzM3NDAwOCA0LjE2Nzg3NCw3LjAxODY4MjYgMy4xMTUwODE5LDYuNTUwMzYyMSAzLjEyNDgzODUsNi4wMzIzMjg5IGMgMC4wMDc5LC0wLjQyNTExMjUgMC41NjQ0OTM2LC0wLjgyMDAyNTcgMS42Njc0NjI5LC0wLjc2MDU1NjQgMC43NDEwNDMsMC4wMzkwMjcgMS4zOTQyNzU5LDAuMDk4OTYxIDIuNjk0NzAxOCwwLjcyNjE3NTcgTCA4Ljc2NjA1NzQsMy43NzAxNzMyIEMgNy41Nzg5OTQ4LDMuMTY2MTg4MyA1LjkzODQ3ODksMi43ODQ3NDg2IDQuNTk0ODQ0OCwyLjc4MzM1NDggaCAtMC4wMDc5IGMgLTEuNTY3NTczMSwwIC0yLjg3MzU3NDMsMC41MDc4MTE5IC0zLjY4MzM3ODY0LDEuMzQ0NTYzMyBDIDAuMzM5NTM4OTksNC43MTIzODk2IDAuMDM1MjIzNTMsNS40NTQ4MjY0IDAuMDIyNjc5MjMsNi4yNzU3ODEyIDAuMDAyMjM2NjYsNy40MDU2OTc2IDAuNDE2NjYzMjIsOC4yMDcxMzkxIDEuMjg2ODY2MSw4Ljg0NjQzMzggYyAwLjczNTQ2NzcsMC41Mzg5NDA0IDEuNjc1MzYxMSwwLjg4ODMyMjQgMi41MDQyMTQyLDEuMTQ1MjQ4IDEuMDIyNTkyOSwwLjMxNjM5NTIgMS44NTY1NTY3LDAuNTkxOTA1MiAxLjg0NjgsMS4xNzk2MjkyIC0wLjAwNzQzLDAuMjEzMjUzIC0wLjA4ODczOSwwLjQxMjU2OCAtMC4yNDIwNTg2LDAuNTc0MjUxIEMgNS4xNDEyMTg5LDEyLjAwODUyNyA0Ljc0OTU1NzksMTIuMTA3NDg4IDQuMjA4NzU5MSwxMi4xMTY3OCAzLjE2NjE4ODMsMTIuMTM5MDggMi4zOTIxNTg0LDExLjk3NjAwNSAxLjE2MDAyOTIsMTEuMjQ3OTcxIEwgMC4wMjI2NzkyMywxMy41MDY0MSBjIDEuMjI4NDEyMzcsMC42OTk2OTMgMi42ODM1NTEyNywxLjEwOTQ3NCA0LjE2ODQyNDk3LDEuMTA5NDc0IGwgMC4xOTA5NTIxLC0wLjAwMjggQyA1LjY3NDU4NCwxNC41ODk4NTQgNi43MTcxNTQ4LDE0LjIyMTg4OCA3LjU1MDY1NCwxMy41NTEgNy41OTg1MDgsMTMuNTEzMzcgNy42NDE3MTYsMTMuNDczODcgNy42ODU4NTM2LDEzLjQzNDg0OSBsIC0wLjM2OTM1OTksMC45ODYzNTQgaCAzLjM0NTE0NzMgbCAwLjU2MTI0MSwtMS43MDY5NTUgYyAwLjU4NzcyNCwwLjIwMTE3NCAxLjI1NjI4OSwwLjMxMTc0OSAxLjk2NjIwMywwLjMxMTc0OSAwLjY5MDg2NiwwIDEuMzQyMjQsLTAuMTA2Mzk0IDEuOTE5Mjc4LC0wLjI5NTAyMyBsIDAuNTQwNzk5LDEuNjg5NzY0IGggNS40NTUzNzcgdiAtMy41MzQyMjkgaCAxLjE4OTg1MSBjIDIuODc0OTY4LDAgNC41NzY4MTEsLTEuNDY1MzYwMyA0LjU3NjgxMSwtMy45MTkzOTc0IDAsLTIuNzM0MTkzMSAtMS42NTI1OTUsLTMuOTg4NjIzMiAtNS4xNzE5NjksLTMuOTg4NjIzMiB6IE0gMTMuMTg5NTUsMTAuNDcwNjg5IGMgLTAuNDI5NzU5LDAgLTAuODMyNTcsLTAuMDc0MzQgLTEuMTc5NjI5LC0wLjIwNTgyIGwgMS4xNjcwODQsLTMuNjgyNDQ5MyBoIDAuMDIyMyBsIDEuMTQ2NjQzLDMuNjkyNjcxMyBjIC0wLjM0NDczNiwwLjEyMjE5IC0wLjczODI1NiwwLjE5NTU5OCAtMS4xNTU5MzUsMC4xOTU1OTggeiBNIDIxLjkxNjIwMiw4LjM1NTM0NzcgSCAyMS4xMDUwMDQgViA1LjM4ODM4ODEgaCAwLjgxMTE5OCBjIDEuMDgxNTk4LDAgMS45NDQzNjcsMC4zNTkxMzg3IDEuOTQ0MzY3LDEuNDYzOTY2NCAwLDEuMTQzMzg5OSAtMC44NjI3NjksMS41MDM0NTc4IC0xLjk0NDM2NywxLjUwMzQ1NzgiCiAgICAgZmlsbD0iI2ZmZmZmZiIKICAgICBmaWxsLXJ1bGU9ImV2ZW5vZGQiCiAgICAgaWQ9InBhdGg5NSIKICAgICBzdHlsZT0iZm9udC1mYW1pbHk6aW5pdGlhbDtzdHJva2Utd2lkdGg6MC40NjQ2MDQiIC8+Cjwvc3ZnPgo=';
libraryImageEntries.set(sapComponentsBtpIcon,{name:'SAP logo',width:37,height:19,image:sapComponentsBtpImage,url:sapComponentsBtpImage,sourceSize:true});
const sapBrandLogos=new Map([
 ['SAP',''],['SAP Concur','Concur'],['SAP Signavio','Signavio'],['SAP SuccessFactors','SuccessFactors'],
 ['SAP Business Network','Business Network'],['SAP Customer Experience','Customer Experience'],
 ['SAP S/4HANA','S/4HANA'],['SAP s/4HANA Cloud','S/4HANA Cloud'],['SAP Ariba','Ariba'],['SAP LeanIX','LeanIX'],
]);
for(const name of sapBrandLogos.keys()){
 libraryImageEntries.set(name,{name,width:37,height:19,image:sapComponentsBtpImage,url:sapComponentsBtpImage,sourceSize:true});
}
const sapComponentsBiggerBox='SAP Components: Bigger SAP Box with multiple layers';
const sapComponentsBiggerPanel='SAP Components: Subaccount panel';
const sapComponentsBiggerLayer='SAP Components: Inner SAP layer';
const sapComponentsBiggerRow='SAP Components: Inner SAP row';
const sapComponentsBiggerRects=[
 [sapComponentsBiggerBox,'',0,0,630,440,'#EBF8FF','#0070F2'],
 [sapComponentsBiggerPanel,'Subaccount',20,55,590,365,'#ffffff','#475E75'],
 [sapComponentsBiggerLayer,'',40,240,180,160,'#EBF8FF','#0070F2'],
 ...[300,330,360].map(y=>[sapComponentsBiggerRow,'',65,y,130,20,'#ffffff','#0070F2']),
];
const sapComponentsBiggerRadius=new Map([
 [sapComponentsBiggerBox,12],[sapComponentsBiggerPanel,12],[sapComponentsBiggerLayer,12],[sapComponentsBiggerRow,8],
]);
const sapComponentsSolutionBoxes=new Map([
 ['SAP Components: SAP On-Premise Solution Box',{label:'SAP On-Premise\nSolutions',width:28,height:30,image:sapEssentialsComposites.get('SAP Essentials: SAP On-Premise Solution Box').parts[1][15].image}],
 ['SAP Components: SAP Cloud Solutions',{label:'SAP Cloud\nSolutions',width:34,height:22,image:'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjUgLTAuNSAyOCAxOC40MTIiIGhlaWdodD0iMTguNDEyIiB3aWR0aD0iMjgiPiYjeGE7CSAgPHN0eWxlIHR5cGU9InRleHQvY3NzIj4uc3QwIHsgc3RvcC1jb2xvcjogcmdiKDM1LCAxNDksIDI1NSk7IH0gLnN0MSB7IHN0b3AtY29sb3I6IHJnYigwLCA4NywgMjEwKTsgfSA8L3N0eWxlPiYjeGE7CTxkZWZzPiYjeGE7CQk8bGluZWFyR3JhZGllbnQgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHkyPSIyMi4wMDgiIHgyPSIxNC44NjkiIHkxPSIyLjExMyIgeDE9IjIuMDM5IiBpZD0iQSI+JiN4YTsJCQk8c3RvcCBjbGFzcz0ic3QwIi8+JiN4YTsJCQk8c3RvcCBjbGFzcz0ic3QxIiBvZmZzZXQ9IjEiLz4mI3hhOwkJPC9saW5lYXJHcmFkaWVudD4mI3hhOwk8L2RlZnM+JiN4YTsJPHBhdGggZmlsbD0idXJsKCNBKSIgZD0iTTUuOTAzIDYuMDQ3QzYuNDM0IDIuMzQ1IDkuNjE5LS41IDEzLjQ2Ny0uNWMyLjgwMSAwIDUuMjQ3IDEuNTA2IDYuNTc3IDMuNzQ5aC4xMjRjNC4wNDkgMCA3LjMzMSAzLjI4MiA3LjMzMSA3LjMzMXMtMy4yODIgNy4zMzEtNy4zMzEgNy4zMzFoLTQuMDU0Yy0uMDg3IDAtLjE3My0uMDAyLS4yNTktLjAwNS0uMDc4LjAwMy0uMTU1LjAwNS0uMjMzLjAwNUg1LjQzMmMtMy4yNzYgMC01LjkzMi0yLjY1Ni01LjkzMi01LjkzMnMyLjY1Ni01LjkzMiA1LjkzMi01LjkzMnpNMTMuNDY3IDIuM2MtMi42NzQgMC00Ljg0MiAyLjE2OC00Ljg0MiA0Ljg0MmE0Ljk0IDQuOTQgMCAwIDAgLjAwNi4yMzggMS40IDEuNCAwIDAgMS0xLjM5OCAxLjQ2N2gtMS44Yy0xLjczIDAtMy4xMzIgMS40MDItMy4xMzIgMy4xMzJzMS40MDIgMy4xMzIgMy4xMzIgMy4xMzJoMTAuMTlhMy4xNCAzLjE0IDAgMCAwIC4xNi0uMDA0IDEuMzkgMS4zOSAwIDAgMSAuMTMxIDBjLjA2Ny4wMDMuMTM0LjAwNC4yMDIuMDA0aDQuMDU0YTQuNTMgNC41MyAwIDEgMCAwLTkuMDYyaC0uOTc3YTEuNCAxLjQgMCAwIDEtMS4yODMtLjg0QzE3LjE2MSAzLjQ5NCAxNS40NTIgMi4zIDEzLjQ2NyAyLjN6IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz4mI3hhOzwvc3ZnPg=='}],
]);
for(const [kind,{width,height,image}] of sapComponentsSolutionBoxes){
 libraryImageEntries.set(kind+' icon',{name:kind+' icon',width,height,image,url:image,sourceSize:true});
}
const sapComponentsClientFrame='SAP Components: Client frame';
const sapComponentsClientNodes=[
 {kind:sapUserClientNodes[0][0],name:'User',x:65,y:0,width:48,height:48,image:sapUserClientNodes[0][5],aspectLocked:true,text:{Size:12}},
 {kind:sapComponentsClientFrame,name:'',x:0,y:110,width:170,height:140,fill:'#F5F6F7',fillEnabled:true,stroke:'#475E75',lineEnabled:true,lineWidth:1.5},
 {kind:sapUserClientNodes[1][0],name:'',x:61,y:160,width:48,height:40,image:sapUserClientNodes[1][5],aspectLocked:true},
 {kind:'Text',name:'Mobile/Desktop',x:0,y:201,width:170,height:14,text:{Size:12,'Font Color':'#222222'}},
 {kind:'Text',name:'Application Clients',x:0,y:215,width:170,height:20,text:{Size:16,Bold:true,'Font Color':'#222222'}},
 {kind:'Waypoint',name:'',x:220,y:170,width:20,height:20},
];

// Draw.io v31.4.2 Sidebar-SAP.js and mxSAP.js.
const sapFoundationalAssets=[
 ["Cloud Integration Automation","Cloud_Integration_Automation"],
 ["SAP Audit Log Service","SAP_Audit_Log_Service"],
 ["SAP BTP, Cloud Foundry Runtime","SAP_BTP,_Cloud_Foundry_runtime"],
 ["SAP Keystore Service","SAP_Keystore_Service"],
 ["SAP Event Broker for SAP Cloud Applications","SAP_Event_Broker_for_SAP_Cloud_Applications"],
 ["SAP Cloud Identity, SAP Malware Scanning Service","SAP_Cloud_Identity,_SAP_Malware_Scanning_Service"],
 ["Application Autoscaler","Application_Autoscaler"],
 ["SAP Service Manager","SAP_Service_Manager"],
 ["SAP Application Logging service for SAP BTP","SAP_Application_Logging_service_for_SAP_BTP"],
 ["SAP BTP, Kyma runtime","SAP_BTP,_Kyma_runtime"],
 ["Cloud Connector","Cloud_Connector2"],
 ["SAP Custom Domain service","SAP_Custom_Domain_service"],
 ["SAP Connectivity Service","SAP_Connectivity_Service"],
 ["SAP Destination service","SAP_Destination_service"],
 ["SAP Job Scheduling service","SAP_Job_Scheduling_service"],
 ["SAP Authorization and Trust Management service","SAP_Authorization_and_Trust_Management_service"],
 ["Object Store on SAP BTP","Object_Store_on_SAP_BTP"],
 ["SAP Alert Notification service for SAP BTP","SAP_Alert_Notification_service_for_SAP_BTP"],
 ["SAP Credential Store","SAP_Credential_Store"],
 ["SAP_Cloud_Logging","SAP_Cloud_Logging"],
 ["SAP Monitoring service for SAP BTP","SAP_Monitoring_service_for_SAP_BTP"],
 ["SAP Master Data Integration","SAP_Master_Data_Integration"],
 ["SAP Secure Login Service for SAP GUI","SAP_Secure_Login_Service_for_SAP_GUI"],
 ["Identity Authentication","Identity_Authentication2"],
 ["Identity Directory","Identity_Directory2"],
 ["SAP Cloud Identity Service","SAP_Cloud_Identity_Service"],
 ["SAP Authorization Management Service","SAP_Authorization_Management_Service"],
 ["SAP Automation Pilot","SAP_Automation_Pilot"],
 ["SAP Continuous Integration and Delivery","SAP_Continuous_Integration_and_Delivery"],
 ["SAP Cloud Transport Management","SAP_Cloud_Transport_Management"],
 ["SAP Content Agent Service","SAP_Content_Agent_Service"],
 ["SAP Personal Data Manager","SAP_Personal_Data_Manager"],
 ["SAP Data Retention Manager","SAP_Data_Retention_Manager"],
 ["SAP Data Privacy Integration","SAP_Data_Privacy_Integration"],
 ["SAP Document Management Service","SAP_Document_Management_Service"],
 ["SAP Solution Lifecycle Management Service","SAP_Solution_Lifecycle_Management_Service"],
 ["SAP Cloud Management Service","SAP_Cloud_Management_Service"],
 ["SAP Software as a Service Provisioning Service","SAP_Software_as_a_Service_Provisioning_Service"],
 ["Landscape Portal for SAP S/4HANA Cloud, ABAP Environment","Landscape_Portal_for_SAP_S4HANA_Cloud_ABAP_Environment"],
 ["OAuth 2.0","OAuth_20"],
 ["SAP PKI Certificate Service","SAP_PKI_Certificate_Service"],
 ["Application Vulnerability Report","Application_Vulnerability_Report"],
 ["Identity Provisioning","Identity_Provisioning2"],
 ["SAP Private Link service","SAP_Private_Link_service"],
 ["Identity Directory","Identity_Directory"],
 ["Identity Provisioning","Identity_Provisioning"],
 ["Identity Authentication","Identity_Authentication"]
];
const sapIconPoints=[[.625,0],[1,.5],[.625,1],[0,.325],[0,.675],[.25,0],[1,0],[1,1],[.25,1]];
function registerSapIcons(category,assets){
 return assets.map(([name,id])=>{
  const key='SAP '+category+': '+name+(assets.filter(([label])=>label===name).length>1?' ('+id+')':'');
  const url='https://raw.githubusercontent.com/jgraph/drawio/v31.4.2/src/main/webapp/img/lib/sap/'+encodeURIComponent(id)+'.svg';
  libraryImageEntries.set(key,{name,url,width:50,height:50,points:sapIconPoints,svg:true,captionBelow:true,sourceSize:true,sapIcon:true});
  return key;
 });
}
const sapFoundational=registerSapIcons('Foundational',sapFoundationalAssets);
const sapIntegrationSuite=registerSapIcons('Integration Suite',[
 ["Advanced Event Mesh","SAP_Integration_Suite_-_Advanced_Event_Mesh"],
 ["API Managment","SAP_Integration_Suite_-_API_Managment"],
 ["Cloud Integration","SAP_Integration_Suite_-_Cloud_Integration"],
 ["Data Space Integration","SAP_Integration_Suite_-_Data_Space_Integration"],
 ["Event Mesh","SAP_Integration_Suite_-_Event_Mesh"],
 ["Integration Advisor","SAP_Integration_Suite_-_Integration_Advisor"],
 ["Integration Assessment","SAP_Integration_Suite_-_Integration_Assessment"],
 ["Migration Assessment","SAP_Integration_Suite_-_Migration_Assessment"],
 ["Open Connectors","SAP_Integration_Suite_-_Open_Connectors"],
 ["Edge Integration Cell","Edge_Integration_Cell"],
 ["SAP Graph","SAP_Integration_Suite_-_SAP_Graph"],
 ["Trading Partner Management","SAP_Integration_Suite_-_Trading_Partner_Management"],
 ["SAP Integration Suite","SAP_Integration_Suite"],
 ["SAP_Business_Accelerator_Hub","SAP_Business_Accelerator_Hub"],
 ["API Business Hub Enterprise","API_Business_Hub_Enterprise"]
]);

const sapAppDevAutomation=registerSapIcons('App Dev Automation',[
 ["Business Application Studio","Business_Application_Studio"],
 ["SAP Build Work Zone - Standard Edition","SAP_Build_Work_Zone_-_Standard_Edition"],
 ["SAP Build Work Zone - Advanced Edition","SAP_Build_Work_Zone_-_Advanced_Edition"],
 ["UI Theme Designer","UI_Theme_Designer"],
 ["SAP Build Apps","SAP_Build_Apps"],
 ["SAP Build Code","SAP_Build_Code"],
 ["SAP Build Process Automation","SAP_Build_Process_Automation"],
 ["SAP Task Center","SAP_Task_Center"],
 ["SAP BTP, ABAP environment","SAP_BTP,_ABAP_environment"],
 ["Extensibility Services for SAP BTP","Extensibility_Service"],
 ["SAP Cloud Application Programming Model","SAP_Cloud_Application_Programming_Model"],
 ["SAP Build","SAP_Build"],
 ["Application Frontend Service","Application_Frontend_Service"],
 ["HTML5_App_Repository","HTML5_App_Repository"],
 ["UI5 flexibility for key users","UI5_flexibility_for_key_users"],
 ["SAP Mobile Services","SAP_Mobile_Services"],
 ["Joule Studio","Joule_Studio"]
]);

const sapDataAnalytics=registerSapIcons('Data Analytics',[
 ["SAP Master Data Governance","SAP_Master_Data_Governance"],
 ["SAP Analytics Cloud Embedded Edition","SAP_Analytics_Cloud_Embedded_Edition"],
 ["SAP Analytics Cloud","SAP_Analytics_Cloud"],
 ["SAP Datasphere","SAP_Datasphere"],
 ["SAP HANA Spatial Services","SAP_HANA_Spatial_Services"],
 ["SAP Persistence Service ASE","SAP_Persistence_Service_ASE"],
 ["SAP HANA Cloud","SAP_HANA_Cloud"],
 ["SAP Business Data Cloud","SAP_Business_Data_Cloud"]
]);

const sapAI=registerSapIcons('AI',[
 ["Data Attribute Recommendation","Data_Attribute_Recommendation"],
 ["Document Information Extraction","Document_Information_Extraction"],
 ["Personalized Recommendation","Personalized_Recommendation"],
 ["SAP Translation Hub","SAP_Translation_Hub"],
 ["SAP Digital Assistant","SAP_Digital_Assistant"],
 ["SAP_AI_Core","SAP_AI_Core"],
 ["Invoice Object Recommendation","Invoice_Object_Recommendation2"],
 ["SAP AI Launchpad","SAP_AI_Launchpad"],
 ["SAP Document Grounding","SAP_Document_Grounding"],
 ["Service Ticket Intelligence","Service_Ticket_Intelligence2"],
 ["SAP HANA Cloud","SAP_HANA_Cloud"],
 ["Business Entity Recognition","Business_Entity_Recognition"]
]);

const sapBtpSaas=registerSapIcons('BTP SaaS',[
 ["Intelligent Situation Automation","Intelligent_Situation_Automation"],
 ["SAP S/4HANA Cloud for Intelligent Intercompany Reconciliation","SAP_S4HANA_Cloud_for_Intelligent_Intercompany_Reconciliation"],
 ["SAP Landscape Management Cloud","SAP_Landscape_Management_Cloud"],
 ["SAP Omnichannel Promotion Pricing","SAP_Omnichannel_Promotion_Pricing"],
 ["SAP Variant Configuration and Pricing","SAP_Variant_Configuration_and_Pricing"]
]);

const sapGenericIcons=sapGenericIconData.map(([name,width,height,encoded])=>{
 const key='SAP Generic Icons: '+name;
 const image='data:image/svg+xml;base64,'+encoded;
 libraryImageEntries.set(key,{name,width,height,image,url:image,captionBelow:true,sourceSize:true});
 return key;
});
const clipartLibraries=Object.fromEntries(Object.entries(clipartFiles).map(([category,[folder,files]])=>{
 const keys=files.map(file=>{
  const name=file.replaceAll('_',' '),key='Clipart '+category+': '+name;
  libraryImageEntries.set(key,{name,preservePng:true,captionBelow:true,url:diagramAssetBase+'clip_art/'+folder+'/'+encodeURIComponent(file)+'_128x128.png'});
  return key;
 });
 return ['Clipart / '+category,keys];
}));
const activeDirectoryKeys=activeDirectoryFiles.map(([name,file,width,height,points])=>{
 const baseKey='Active Directory: '+name;
 const key=libraryImageEntries.has(baseKey)?baseKey+' ('+file.slice(0,-4)+')':baseKey;
 const url=diagramAssetBase+'active_directory/'+encodeURIComponent(file);
 libraryImageEntries.set(key,{name,url,width,height,points,svg:true,captionBelow:true,sourceSize:true});
 return key;
});
const atlassianLegacyImages=new Set(Object.values(atlassianLegacySvg));
const atlassianLegacyLogos=[
 ['Atlassian','Atlassian_Logo.svg',66,66],
 ['Bamboo','Bamboo_Logo.svg',64,74],
 ['Bitbucket','Bitbucket_Logo.svg',57,50],
 ['Clover','Clover_Logo.svg',71,71],
 ['Confluence','Confluence_Logo.svg',63,57],
 ['Crowd','Crowd_Logo.svg',66,65],
 ['Crucible','Crucible_Logo.svg',61,61],
 ['Fisheye','Fisheye_Logo.svg',71,59],
 ['Hipchat','Hipchat_Logo.svg',66,62],
 ['Jira','Jira_Logo.svg',72,72],
 ['Jira Core','Jira_Core_Logo.svg',55,66],
 ['Jira Service Desk','Jira_Service_Desk_Logo.svg',59,76],
 ['Jira Software','Jira_Software_Logo.svg',74,76],
 ['Sourcetree','Sourcetree_Logo.svg',57,71],
 ['Statuspage','Statuspage_Logo.svg',75,52],
 ['Stride','Stride_Logo.svg',69,57],
 ['Trello','Trello_Logo.svg',70,70],
].map(([name,file,width,height])=>{
 const key='Atlassian: '+name;
 const image=atlassianLegacySvg[file];
 libraryImageEntries.set(key,{name,url:image,image,width,height,sourceSize:true,captionBelow:true});
 return key;
});
const atlassianAppData=[
 ["Admin",48,48,"#dddee1","#101214",null,false,1,[24,24,["M10.444 5 L13.555 5 L14.535 7.61 L17.285 7.153 L18.84 9.847 L17.07 12 L18.84 14.153 L17.285 16.847 L14.535 16.39 L13.556 19 L10.446 19 L9.466 16.39 L6.716 16.847 L5.161 14.153 L6.931 12 L5.16 9.847 L6.715 7.153 L9.465 7.61 L10.444 5 Z M12 14.625 A2.625 2.625 0 1 0 12 9.375 A2.625 2.625 0 0 0 12 14.625 Z"]]],
 ["Align",48,48,"#fb9700","#101214",null,false,1,[24,24,["M18.545 18.545 L6.281 18.545 C5.705 18.545 5.455 18.295 5.455 17.719 L5.455 10.285 L9.935 10.285 L9.935 14.065 L14.065 14.065 A4.49 4.49 0 0 1 18.545 18.545 Z M5.455 5.455 L17.719 5.454 Q18.545 5.455 18.545 6.28 L18.545 13.715 L14.065 13.715 L14.065 9.935 L9.91 9.935 A4.454 4.454 0 0 1 5.455 5.455 Z"]]],
 ["Analytics",48,48,"#dddee1","#101214",null,false,1,[24,24,["M14.63 5.88 L17.69 5.87 L17.69 15.07 L14.63 15.07 L14.63 5.88 Z M5.88 18.13 L5.87 16.38 L17.69 16.38 L17.69 18.13 L5.88 18.13 Z M5.88 15.06 L5.88 10.25 L8.94 10.25 L8.94 15.06 L5.88 15.06 Z M10.25 8.5 L13.31 8.5 L13.31 15.06 L10.25 15.06 L10.25 8.5 Z"]]],
 ["Assets",48,48,"#ffc716","#101214",null,false,1,[24,24,["M8.34 11.495 L8.34 13.796 L6.523 13.796 L6.523 11.258 A3.638 3.638 0 1 1 11.258 6.523 L13.795 6.523 L13.795 8.341 L11.495 8.341 A3.64 3.64 0 0 1 8.34 11.495 Z M7.887 9.25 A1.364 1.364 0 1 0 7.887 6.523 A1.364 1.364 0 0 0 7.887 9.25 Z M19.25 7.43 A2.27 2.27 0 1 1 14.71 7.43 A2.27 2.27 0 0 1 19.26 7.43 Z M7.43 19.26 A2.27 2.27 0 0 1 7.43 14.71 A2.27 2.27 0 1 1 7.43 19.25 Z M16.98 19.26 A2.27 2.27 0 0 1 16.98 14.71 A2.27 2.27 0 1 1 16.98 19.25 Z M13.8 16.07 L13.8 17.89 L10.62 17.89 L10.62 16.07 L13.8 16.07 Z M16.07 10.61 L17.89 10.61 L17.89 13.79 L16.07 13.79 L16.07 10.61 Z"]]],
 ["Atlassian",48,47.9,null,"#1868db",null,false,1,[23.13,23.09,["M22.878 21.711 C23.086 22.128 23.128 22.253 23.128 22.461 C23.128 22.878 22.836 23.086 22.295 23.086 L14.96 23.086 C14.377 23.086 14.127 22.961 13.793 22.295 C10.793 16.252 8.751 12.501 8.751 8.5 C8.751 5.625 9.418 2.875 10.918 0.5 C11.168 0.083 11.418 0 11.626 0 C11.876 0 12.085 0.083 12.293 0.541 L22.878 21.711 Z M7.501 11.709 C8.501 13.209 9.793 16.043 9.793 18.96 C9.793 20.001 9.709 20.877 9.459 21.877 C9.251 22.669 8.876 23.085 8.376 23.085 L0.916 23.085 C0.291 23.085 0 22.752 0 22.418 C0 22.252 0.041 22.127 0.208 21.793 L5.501 11.21 C5.876 10.459 6.001 10.376 6.209 10.376 C6.417 10.376 6.667 10.46 7.501 11.71 Z"]]],
 ["Atlassian Marketplace",48,47.9,null,"#1868db",null,false,1,[23.13,23.09,["M22.878 21.711 C23.086 22.128 23.128 22.253 23.128 22.461 C23.128 22.878 22.836 23.086 22.295 23.086 L14.96 23.086 C14.377 23.086 14.127 22.961 13.793 22.295 C10.793 16.252 8.751 12.502 8.751 8.5 C8.751 5.626 9.418 2.875 10.918 0.5 C11.168 0.083 11.418 0 11.626 0 C11.876 0 12.085 0.083 12.293 0.541 L22.878 21.711 Z M7.501 11.71 C8.501 13.21 9.793 16.044 9.793 18.961 C9.793 20.003 9.709 20.878 9.459 21.878 C9.251 22.67 8.876 23.086 8.376 23.086 L0.916 23.086 C0.291 23.086 0 22.753 0 22.42 C0 22.253 0.041 22.128 0.208 21.794 L5.501 11.21 C5.876 10.46 6.001 10.376 6.209 10.376 C6.417 10.376 6.667 10.46 7.501 11.71 Z"]]],
 ["Bamboo",48,48,"#fff","#1868db","#dddee1",false,1,[24,24,["M9.215 12.652 A2.75 2.75 0 0 0 11.964 15.394 L11.964 19.599 A6.964 6.964 0 0 1 5.115 13.872 L5.066 13.555 L9.215 12.652 Z M18.475 12.652 A0.44 0.44 0 0 1 18.911 13.12 C18.689 16.431 16.128 19.109 12.868 19.534 L11.964 15.394 A2.75 2.75 0 0 0 14.687 13.024 A0.44 0.44 0 0 1 15.127 12.652 L18.475 12.652 Z M11.963 9.91 A2.75 2.75 0 0 0 9.215 12.652 L5 12.652 L5 12.587 C5.033 9.092 7.668 6.213 11.059 5.771 L11.963 9.91 Z M11.963 3.938 A0.436 0.436 0 0 1 12.683 3.608 L17.507 7.746 A0.436 0.436 0 0 1 17.507 8.408 L12.684 12.547 A0.436 0.436 0 0 1 11.964 12.216 L11.963 3.938 Z"]]],
 ["Bitbucket",48,48,"#94c748","#101214",null,false,1,[24,24,["M17.898 11.353 L16.904 17.417 C16.839 17.784 16.58 18 16.213 18 L7.787 18 C7.42 18 7.16 17.784 7.096 17.417 L5.346 6.604 C5.28 6.237 5.476 6 5.82 6 L18.178 6 C18.524 6 18.718 6.237 18.653 6.604 L18.178 9.454 C18.113 9.864 17.875 10.036 17.487 10.036 L10.055 10.036 C9.946 10.036 9.882 10.101 9.903 10.23 L10.487 13.813 C10.508 13.899 10.573 13.964 10.659 13.964 L13.339 13.964 C13.425 13.964 13.489 13.899 13.511 13.813 L13.921 11.223 C13.965 10.899 14.181 10.77 14.484 10.77 L17.4 10.77 C17.832 10.77 17.962 10.986 17.897 11.352 Z"]]],
 ["Bitbucket Data Center",48,48,"#fff","#1868db","#dddee1",false,1,[24,24,["M17.843 11.763 L16.857 17.787 C16.792 18.152 16.535 18.367 16.171 18.367 L7.81 18.367 C7.445 18.367 7.188 18.152 7.124 17.787 L5.387 7.047 C5.323 6.683 5.516 6.447 5.859 6.447 L18.121 6.447 C18.464 6.447 18.657 6.683 18.593 7.047 L18.121 9.877 C18.057 10.284 17.821 10.456 17.435 10.456 L10.061 10.456 C9.954 10.456 9.889 10.52 9.911 10.649 L10.49 14.207 C10.511 14.293 10.575 14.357 10.661 14.357 L13.319 14.357 C13.405 14.357 13.469 14.293 13.491 14.207 L13.898 11.635 C13.941 11.313 14.155 11.185 14.456 11.185 L17.35 11.185 C17.778 11.185 17.907 11.399 17.843 11.763 Z"]]],
 ["Chat",48,48,"#dddee1","#101214",null,false,1,[24,24,["M18.563 16.688 L10.125 16.688 L5.438 19.5 L5.438 5.438 L18.563 5.438 L18.563 16.688 Z M11.733 7.313 L11.478 7.96 C11.116 8.88 10.935 9.34 10.6 9.687 C10.266 10.033 9.813 10.23 8.906 10.625 L8.518 10.795 L8.518 11.33 L8.906 11.5 C9.813 11.894 10.266 12.092 10.6 12.438 C10.935 12.784 11.116 13.245 11.478 14.165 L11.733 14.813 L12.268 14.813 L12.523 14.165 C12.885 13.245 13.066 12.785 13.4 12.438 C13.735 12.092 14.188 11.894 15.094 11.499 L15.482 11.33 L15.482 10.795 L15.094 10.625 C14.188 10.23 13.734 10.033 13.4 9.687 C13.066 9.34 12.885 8.88 12.523 7.96 L12.268 7.313 L11.733 7.313 Z"]]],
 ["Company Hub",48,48,"#dddee1","#101214",null,false,1,[24,24,["M6.75 19 L6.75 5 L17.25 5 L17.25 19 L13.313 19 L13.313 15.938 L10.688 15.938 L10.688 19 L6.75 19 Z M9.375 8.063 L11.125 8.063 L11.125 6.75 L9.375 6.75 L9.375 8.063 Z M12.875 8.063 L14.625 8.063 L14.625 6.75 L12.875 6.75 L12.875 8.063 Z M11.125 11.125 L11.125 9.813 L9.375 9.813 L9.375 11.125 L11.125 11.125 Z M9.375 14.188 L11.125 14.188 L11.125 12.875 L9.375 12.875 L9.375 14.188 Z M14.625 11.125 L14.625 9.813 L12.875 9.813 L12.875 11.125 L14.625 11.125 Z M12.875 14.188 L14.625 14.188 L14.625 12.875 L12.875 12.875 L12.875 14.188 Z"]]],
 ["Compass",48,48,"#94c748","#101214",null,false,1,[24,24,["M12.75 7.877 L12.75 4.507 L18.91 4.5 L18.917 4.5 A0.59 0.59 0 0 1 19.5 5.098 L19.5 11.245 L16.134 11.245 L16.134 7.877 L12.75 7.877 Z M12.75 14.615 L12.75 11.245 L16.118 11.245 L16.118 17.41 A0.59 0.59 0 0 1 15.527 18 L6.583 18 A0.59 0.59 0 0 1 6 17.402 L6 8.467 A0.59 0.59 0 0 1 6.591 7.877 L12.751 7.877 L12.751 11.245 L9.373 11.245 L9.373 14.615 L12.75 14.615 Z"]]],
 ["Confluence",48,48,"#1868db","#fff",null,false,1,[24,24,["M17.888 14.461 C18.206 14.618 18.296 14.82 18.16 15.135 L16.89 17.918 C16.753 18.232 16.458 18.299 16.186 18.165 L13.509 16.908 C12.579 16.459 11.83 16.279 11.194 16.279 C10.469 16.279 9.901 16.593 9.266 17.559 L8.858 18.187 C8.721 18.389 8.631 18.457 8.495 18.457 C8.382 18.457 8.268 18.412 8.132 18.322 L5.568 16.728 C5.318 16.571 5.25 16.459 5.25 16.324 C5.25 16.189 5.295 16.077 5.499 15.763 L5.749 15.381 C7.269 13.047 8.971 12.216 10.968 12.216 C12.669 12.216 13.849 12.508 17.888 14.461 Z M6.112 9.545 C5.795 9.388 5.704 9.186 5.84 8.872 L7.111 6.09 C7.247 5.775 7.542 5.708 7.814 5.843 L10.492 7.098 C11.422 7.548 12.171 7.728 12.807 7.728 C13.532 7.728 14.1 7.413 14.735 6.448 L15.143 5.82 C15.28 5.617 15.37 5.55 15.506 5.55 C15.62 5.55 15.733 5.595 15.87 5.685 L18.432 7.278 C18.682 7.435 18.75 7.548 18.75 7.682 C18.75 7.817 18.705 7.929 18.501 8.244 L18.251 8.625 C16.731 10.96 15.029 11.79 13.032 11.79 C11.331 11.79 10.151 11.498 6.112 9.545 Z"]]],
 ["Confluence Data Center",48,48,"#fff","#1868db","#dddee1",false,1,[24,24,["M17.369 14.265 C17.661 14.409 17.744 14.594 17.619 14.883 L16.454 17.435 C16.329 17.723 16.059 17.785 15.809 17.661 L13.354 16.509 C12.502 16.097 11.815 15.932 11.232 15.932 C10.566 15.932 10.046 16.22 9.464 17.105 L9.089 17.682 C8.964 17.867 8.881 17.929 8.756 17.929 C8.653 17.929 8.548 17.888 8.423 17.805 L6.073 16.343 C5.844 16.2 5.781 16.097 5.781 15.973 C5.781 15.849 5.823 15.747 6.01 15.459 L6.239 15.109 C7.633 12.968 9.194 12.207 11.024 12.207 C12.585 12.207 13.666 12.475 17.37 14.265 Z M6.572 9.757 C6.281 9.613 6.197 9.428 6.322 9.14 L7.487 6.588 C7.612 6.3 7.882 6.238 8.132 6.361 L10.587 7.514 C11.44 7.926 12.127 8.09 12.709 8.09 C13.375 8.09 13.895 7.802 14.478 6.917 L14.852 6.341 C14.977 6.155 15.06 6.094 15.185 6.094 C15.289 6.094 15.393 6.135 15.518 6.217 L17.87 7.679 C18.098 7.823 18.16 7.926 18.16 8.049 C18.16 8.173 18.119 8.276 17.932 8.564 L17.703 8.914 C16.308 11.054 14.748 11.816 12.918 11.816 C11.357 11.816 10.275 11.548 6.572 9.757 Z"]]],
 ["Crowd",48,48,"#fff","#1868db","#dddee1",false,1,[24,24,["M18.71 7.463 A0.44 0.44 0 0 1 19 7.896 L18.86 11.703 C18.757 14.851 17.177 17.192 14.697 18.721 A0.446 0.446 0 0 1 14.052 18.517 L12.606 15.105 A0.22 0.22 0 0 1 12.746 14.807 A2.585 2.585 0 1 0 11.254 14.807 A0.22 0.22 0 0 1 11.394 15.105 L9.949 18.517 A0.446 0.446 0 0 1 9.303 18.721 C6.824 17.192 5.243 14.851 5.14 11.703 L5 7.896 A0.44 0.44 0 0 1 5.29 7.463 L12 4.993 L18.71 7.463 Z"]]],
 ["Customer Service Management",48,48,"#ffc716","#101214",null,false,1,[24,24,["M16.43 17.42 A6.97 6.97 0 0 1 12 19 L6.4 19 L6.4 18.53 L10.24 14.75 A3.25 3.25 0 0 0 12 15.27 C12.65 15.27 13.25 15.08 13.76 14.76 L16.43 17.42 Z M17.42 16.43 L14.76 13.76 C15.08 13.25 15.27 12.65 15.27 12 C15.27 11.35 15.08 10.75 14.75 10.24 L17.42 7.57 A6.97 6.97 0 0 1 19 12 A6.97 6.97 0 0 1 17.42 16.43 Z M16.43 6.58 L13.76 9.25 A3.25 3.25 0 0 0 12 8.73 C11.35 8.73 10.75 8.92 10.24 9.25 L7.57 6.58 A6.97 6.97 0 0 1 12 5 C13.68 5 15.22 5.59 16.43 6.58 Z M6.58 7.57 L9.25 10.24 C8.92 10.75 8.73 11.35 8.73 12 A3.25 3.25 0 0 0 9.25 13.76 L6.58 16.43 C5.59 15.22 5 13.68 5 12 A6.97 6.97 0 0 1 6.58 7.57 Z"]]],
 ["DX",48,48,"#94c748","#101214",null,false,1,[48,48,["M36.22 26.75 L41.12 34 L36.34 34 C35.82 33.4 35.32 32.69 34.87 32.02 C34.19 31 34.19 29.61 34.9 28.61 L36.22 26.75 Z M28.92 21.25 L24.02 14 L28.8 14 C29.32 14.6 29.82 15.31 30.27 15.98 C30.95 17 30.95 18.39 30.25 19.39 L28.92 21.25 Z M35.9 15.23 C36.4 14.39 36.97 14.07 37.85 14.07 L41.75 14 L29.07 33.27 A1.46 1.46 0 0 1 27.85 33.94 L23.6 33.94 C27.67 27.69 31.97 21.57 35.91 15.24 Z M8 33.93 L8 20.55 C8 19.12 9.13 17.96 10.52 17.96 L12.28 17.96 L8 14.06 L14.89 14.06 C21.05 14.06 24.81 17.94 24.81 24 C24.81 30.06 21.05 33.94 14.89 33.94 L8 33.94 Z M12.41 30.03 L14.9 30.04 C18.39 30.04 20.36 27.65 20.36 24 C20.36 20.34 18.39 17.96 14.87 17.96 L12.41 17.96 L12.41 30.03 Z"]]],
 ["Feedback",48,48,"#c97cf4","#101214",null,false,1,[48,48,["M20 19 L25 19 L25 30 L20 30 L20 19 Z M27 10 L32 10 L32 38 L27 38 L27 10 Z M34 16 L39 16 L39 32 L34 32 L34 16 Z M13 16 L18 16 L18 32 L13 32 L13 16 Z M6 21 L11 21 L11 28 L6 28 L6 21 Z"]]],
 ["Focus",48,48,"#fb9700","#101214",null,false,1,[24,24,["M20.84 12.21 L16.42 16.628 A6.25 6.25 0 0 1 7.582 16.628 L6.424 15.47 L9.45 12.445 L10.607 13.603 C11.376 14.372 12.626 14.372 13.396 13.603 L14.79 12.21 A4.29 4.29 0 0 1 20.84 12.21 Z M3.16 11.792 L3.162 11.791 L7.582 7.372 A6.25 6.25 0 0 1 16.42 7.372 L17.578 8.53 L14.552 11.555 L13.394 10.397 A1.973 1.973 0 0 0 10.606 10.397 L9.194 11.809 A4.253 4.253 0 0 1 3.16 11.792 Z"]]],
 ["Goals",48,48,"#dddee1","#101214",null,false,1,[24,24,["M14.352 12 A2.352 2.352 0 1 1 9.648 12 A2.352 2.352 0 0 1 14.352 12 Z M12 18.563 A6.562 6.562 0 0 1 12 5.438 A6.562 6.562 0 1 1 12 18.563 Z M16.102 12 A4.102 4.102 0 0 0 7.898 12 A4.102 4.102 0 1 0 16.102 12 Z"]]],
 ["Guard",48,48,"#dddee1","#101214",null,false,1,[24,24,["M5.49 10.87 C5.117 10.87 4.917 10.67 4.917 10.297 L4.917 5.907 C4.917 5.533 5.116 5.333 5.49 5.333 L8.234 5.333 C8.607 5.333 8.807 5.533 8.807 5.907 L8.807 8.127 L10.055 8.127 L10.055 5.907 C10.055 5.533 10.255 5.333 10.629 5.333 L13.372 5.333 C13.746 5.333 13.946 5.533 13.946 5.907 L13.946 8.127 L15.193 8.127 L15.193 5.907 C15.193 5.533 15.392 5.333 15.766 5.333 L18.51 5.333 C18.884 5.333 19.084 5.533 19.084 5.907 L19.084 10.296 C19.084 10.67 18.884 10.87 18.51 10.87 L5.49 10.87 Z M5.715 14.71 A8.7 8.7 0 0 1 5.215 12.217 C5.191 11.893 5.341 11.718 5.69 11.718 L18.31 11.718 C18.659 11.718 18.808 11.868 18.808 12.167 A8.2 8.2 0 0 1 18.285 14.711 C18.135 15.11 17.91 15.284 17.486 15.284 L6.513 15.284 C6.089 15.284 5.864 15.11 5.715 14.711 Z M17.262 16.781 C16.065 18.253 14.095 19.2 12 19.2 C9.905 19.2 7.884 18.252 6.712 16.78 C6.413 16.382 6.562 16.132 6.862 16.132 L17.137 16.132 C17.437 16.132 17.587 16.382 17.262 16.781 Z"]]],
 ["Guard Detect",48,48,"#dddee1","#101214",null,false,1,[24,24,["M5.49 10.87 C5.117 10.87 4.917 10.67 4.917 10.297 L4.917 5.907 C4.917 5.533 5.116 5.333 5.49 5.333 L8.234 5.333 C8.607 5.333 8.807 5.533 8.807 5.907 L8.807 8.127 L10.055 8.127 L10.055 5.907 C10.055 5.533 10.255 5.333 10.629 5.333 L13.372 5.333 C13.746 5.333 13.946 5.533 13.946 5.907 L13.946 8.127 L15.193 8.127 L15.193 5.907 C15.193 5.533 15.392 5.333 15.766 5.333 L18.51 5.333 C18.884 5.333 19.084 5.533 19.084 5.907 L19.084 10.296 C19.084 10.67 18.884 10.87 18.51 10.87 L5.49 10.87 Z M5.715 14.71 A8.7 8.7 0 0 1 5.215 12.217 C5.191 11.893 5.341 11.718 5.69 11.718 L18.31 11.718 C18.659 11.718 18.808 11.868 18.808 12.167 A8.2 8.2 0 0 1 18.285 14.711 C18.135 15.11 17.91 15.284 17.486 15.284 L6.513 15.284 C6.089 15.284 5.864 15.11 5.715 14.711 Z M17.262 16.781 C16.065 18.253 14.095 19.2 12 19.2 C9.905 19.2 7.884 18.252 6.712 16.78 C6.413 16.382 6.562 16.132 6.862 16.132 L17.137 16.132 C17.437 16.132 17.587 16.382 17.262 16.781 Z"]]],
 ["Home",48,48,"#dddee1","#101214",null,false,1,[24,24,["M5.875 10.688 L12 5 L18.125 10.688 L18.125 18.125 L13.75 18.125 L13.75 13.75 L10.25 13.75 L10.25 18.125 L5.875 18.125 L5.875 10.688 Z"]]],
 ["Hub",48,48,"#dddee1","#101214",null,false,1,[32,32,["M9 25.333 L9 6.667 L23 6.667 L23 25.333 L17.75 25.333 L17.75 21.25 L14.25 21.25 L14.25 25.333 L9 25.333 Z M12.5 10.75 L14.833 10.75 L14.833 9 L12.5 9 L12.5 10.75 Z M17.167 10.75 L19.5 10.75 L19.5 9 L17.167 9 L17.167 10.75 Z M14.833 14.833 L14.833 13.083 L12.5 13.083 L12.5 14.833 L14.833 14.833 Z M12.5 18.916 L14.833 18.916 L14.833 17.166 L12.5 17.166 L12.5 18.916 Z M19.5 14.833 L19.5 13.083 L17.167 13.083 L17.167 14.833 L19.5 14.833 Z M17.167 18.916 L19.5 18.916 L19.5 17.166 L17.167 17.166 L17.167 18.916 Z"]]],
 ["Jira",48,48,"#1868db","#fff",null,false,1,[24,24,["M9.051 15.434 L7.734 15.434 C5.746 15.434 4.321 14.216 4.321 12.434 L11.406 12.434 C11.773 12.434 12.011 12.694 12.011 13.064 L12.011 20.194 C10.239 20.194 9.051 18.759 9.051 16.76 L9.051 15.434 Z M12.551 11.891 L11.233 11.891 C9.246 11.891 7.82 10.695 7.82 8.913 L14.905 8.913 C15.272 8.913 15.532 9.152 15.532 9.521 L15.532 16.651 C13.76 16.651 12.551 15.216 12.551 13.217 L12.551 11.891 Z M16.071 8.369 L14.754 8.369 C12.767 8.369 11.341 7.152 11.341 5.369 L18.426 5.369 C18.793 5.369 19.031 5.631 19.031 5.979 L19.031 13.108 C17.26 13.108 16.071 11.673 16.071 9.674 L16.071 8.369 Z"]]],
 ["Jira Align",48,48,null,"#1868db",null,false,1,[19.04,19.04,["M19.04 19.04 L1.201 19.04 C0.364 19.04 0 18.676 0 17.839 L0 7.026 L6.516 7.026 L6.516 12.523 L12.523 12.523 C16.091 12.523 19.04 15.436 19.04 19.04 Z M0 0 L17.839 0 Q19.04 0.001 19.04 1.201 L19.04 12.013 L12.523 12.013 L12.523 6.517 L6.48 6.517 C2.876 6.517 0 3.604 0 0 Z"]]],
 ["Jira Coding Agent",43.1,48,"#1868db","#fff",null,true,0.8971,[24,24,["M9.051 15.434 L7.734 15.434 C5.746 15.434 4.321 14.216 4.321 12.434 L11.406 12.434 C11.773 12.434 12.011 12.694 12.011 13.064 L12.011 20.194 C10.239 20.194 9.051 18.759 9.051 16.76 L9.051 15.434 Z M12.551 11.891 L11.233 11.891 C9.246 11.891 7.82 10.695 7.82 8.913 L14.905 8.913 C15.272 8.913 15.532 9.152 15.532 9.521 L15.532 16.651 C13.76 16.651 12.551 15.216 12.551 13.217 L12.551 11.891 Z M16.071 8.369 L14.754 8.369 C12.767 8.369 11.341 7.152 11.341 5.369 L18.426 5.369 C18.793 5.369 19.031 5.631 19.031 5.979 L19.031 13.108 C17.26 13.108 16.071 11.673 16.071 9.674 L16.071 8.369 Z"]]],
 ["Jira Data Center",48,48,"#fff","#1868db","#dddee1",false,1,[24,24,["M8.974 15.523 L7.62 15.523 C5.58 15.523 4.118 14.274 4.118 12.445 L11.389 12.445 C11.766 12.445 12.009 12.713 12.009 13.092 L12.009 20.409 C10.192 20.409 8.973 18.937 8.973 16.884 L8.974 15.523 Z M12.565 11.887 L11.213 11.887 C9.173 11.887 7.71 10.66 7.71 8.831 L14.982 8.831 C15.358 8.831 15.624 9.076 15.624 9.456 L15.624 16.773 C13.807 16.773 12.565 15.3 12.565 13.248 L12.565 11.887 Z M16.179 8.273 L14.826 8.273 C12.786 8.273 11.324 7.024 11.324 5.195 L18.595 5.195 C18.972 5.195 19.215 5.463 19.215 5.819 L19.215 13.137 C17.398 13.137 16.179 11.664 16.179 9.612 L16.179 8.273 Z"]]],
 ["Jira Product Discovery",48,48,"#c97cf4","#101214",null,false,1,[24,24,["M13.467 4.882 A9.47 9.47 0 0 0 18.889 4.882 C19.048 4.847 19.154 4.952 19.119 5.111 C18.606 6.961 18.606 8.669 19.119 10.519 C19.154 10.659 19.047 10.783 18.889 10.73 A10.1 10.1 0 0 0 13.467 10.73 C13.325 10.783 13.202 10.66 13.255 10.519 C13.731 8.669 13.731 6.96 13.255 5.111 C13.202 4.952 13.325 4.847 13.467 4.881 Z M14.191 11.434 L18.429 11.434 L18.429 11.997 C18.429 15.52 15.551 18.374 12.018 18.374 A6.37 6.37 0 0 1 5.625 11.997 A6.387 6.387 0 0 1 12.018 5.603 C12.195 5.603 12.372 5.603 12.548 5.62 L12.548 9.83 L12.195 9.83 C10.835 9.83 9.864 10.782 9.864 11.98 A2.153 2.153 0 0 0 12.018 14.146 C13.219 14.146 14.191 13.124 14.191 11.734 L14.191 11.434 Z"]]],
 ["Jira Service Management",48,48,"#ffc716","#101214",null,false,1,[24,24,["M13.744 10.156 L18.322 10.156 C19.01 10.156 19.244 10.81 18.825 11.33 L11.665 20.167 C9.351 18.322 9.569 15.404 11.263 13.275 L13.744 10.156 Z M10.206 13.677 L5.63 13.677 C4.942 13.677 4.707 13.023 5.126 12.504 L12.286 3.667 C14.601 5.511 14.349 8.395 12.672 10.542 L10.206 13.677 Z"]]],
 ["Jira Service Management Data Center",48,48,"#fff","#1868db","#dddee1",false,1,[25,24,["M14.117 10.203 L18.581 10.203 C19.251 10.203 19.48 10.84 19.071 11.347 L12.091 19.963 C9.834 18.165 10.047 15.32 11.698 13.243 L14.117 10.203 Z M10.667 13.636 L6.205 13.636 C5.535 13.636 5.306 12.998 5.715 12.492 L12.696 3.875 C14.952 5.674 14.707 8.485 13.072 10.579 L10.667 13.636 Z"]]],
 ["Loom",48,48,"#1868db","#fff",null,false,1,[24,24,["M19.083 11.212 L19.083 12.788 L14.941 12.788 L18.528 14.858 L17.74 16.223 L14.153 14.152 L16.223 17.74 L14.858 18.527 L12.788 14.94 L12.788 19.082 L11.211 19.082 L11.211 14.94 L9.141 18.527 L7.776 17.74 L9.847 14.153 L6.26 16.223 L5.472 14.858 L9.059 12.787 L4.917 12.787 L4.917 11.21 L9.059 11.21 L5.472 9.14 L6.26 7.776 L9.847 9.847 L7.776 6.259 L9.141 5.472 L11.212 9.059 L11.212 4.917 L12.788 4.917 L12.788 9.059 L14.859 5.472 L16.223 6.26 L14.153 9.847 L17.741 7.776 L18.529 9.141 L14.941 11.212 L19.083 11.212 Z M12 14.143 A2.151 2.151 0 0 0 12 9.841 A2.151 2.151 0 1 0 12 14.143 Z"]]],
 ["Loom Internal",48,48,"#625df5","#fff",null,false,1,[24,24,["M19.083 11.212 L19.083 12.788 L14.941 12.788 L18.528 14.858 L17.74 16.223 L14.153 14.152 L16.223 17.74 L14.858 18.527 L12.788 14.94 L12.788 19.082 L11.211 19.082 L11.211 14.94 L9.141 18.527 L7.776 17.74 L9.847 14.153 L6.26 16.223 L5.472 14.858 L9.059 12.787 L4.917 12.787 L4.917 11.21 L9.059 11.21 L5.472 9.14 L6.26 7.776 L9.847 9.847 L7.776 6.259 L9.141 5.472 L11.212 9.059 L11.212 4.917 L12.788 4.917 L12.788 9.059 L14.859 5.472 L16.223 6.26 L14.153 9.847 L17.741 7.776 L18.529 9.141 L14.941 11.212 L19.083 11.212 Z M12 14.143 A2.151 2.151 0 0 0 12 9.841 A2.151 2.151 0 1 0 12 14.143 Z"]]],
 ["Opsgenie",48,48,"#ffc716","#101214",null,false,1,[24,24,["M12.696 19.45 C12.206 19.811 11.947 19.786 11.456 19.424 C9.081 17.72 6.886 15.783 5.414 13.769 C5.259 13.562 5.336 13.279 5.569 13.149 L8.254 11.471 Q8.604 11.238 8.874 11.548 C9.907 12.736 10.914 13.898 12.076 14.724 C13.238 13.898 14.246 12.736 15.278 11.548 Q15.55 11.238 15.898 11.47 L18.584 13.149 C18.816 13.279 18.894 13.562 18.739 13.769 C17.267 15.783 15.072 17.719 12.696 19.449 Z M12.076 12.038 C9.907 12.038 8.203 10.333 8.203 8.19 C8.203 6.047 9.959 4.29 12.076 4.29 C14.194 4.29 15.95 6.072 15.95 8.19 C15.95 10.308 14.194 12.038 12.076 12.038 Z"]]],
 ["Projects",48,48,"#dddee1","#101214",null,false,1,[24,24,["M5.106 14.44 L6.962 12.584 L5.106 10.728 L6.653 9.18 L10.365 9.18 L13.149 6.396 L17.481 6.396 L17.481 10.726 L14.696 13.511 L14.696 17.223 L13.15 18.77 L11.293 16.914 L9.437 18.77 L7.737 17.07 L10.521 14.286 L9.593 13.358 L6.809 16.142 L5.106 14.44 Z M15.315 10.109 A1.094 1.094 0 0 0 13.768 8.563 A1.094 1.094 0 1 0 15.315 10.109 Z"]]],
 ["Rovo",48,48,"#1868db","#fff",null,false,1,[24,24,["M11.057 5.257 A1.57 1.57 0 0 1 12.596 5.272 L17.217 7.94 C17.701 8.219 18 8.737 18 9.294 L18 14.63 A1.56 1.56 0 0 1 17.218 15.985 L13.744 17.99 A2 2 0 0 0 13.864 17.299 L13.864 11.962 C13.864 11.229 13.474 10.553 12.838 10.188 L10.248 8.693 L10.248 6.626 Q10.249 6.38 10.322 6.153 C10.439 5.789 10.688 5.473 11.029 5.276 L11.057 5.257 Z M9.881 5.94 A2 2 0 0 0 9.761 6.631 L9.761 11.968 A2.05 2.05 0 0 0 10.787 13.743 L13.376 15.238 L13.376 17.305 A1.57 1.57 0 0 1 12.595 18.655 L12.568 18.674 C12.089 18.938 11.504 18.933 11.029 18.659 L6.408 15.991 C5.925 15.712 5.625 15.194 5.625 14.637 L5.625 9.3 A1.56 1.56 0 0 1 6.408 7.945 L9.881 5.94 Z"]]],
 ["Rovo Dev",48,48,"#94c748","#101214",null,false,1,[24,24,["M11.26 4.71 A1.7 1.7 0 0 1 12.926 4.727 L17.932 7.617 C18.456 7.919 18.78 8.48 18.78 9.084 L18.78 14.864 A1.69 1.69 0 0 1 17.932 16.331 L14.169 18.503 L14.193 18.433 C14.263 18.217 14.3 17.988 14.3 17.754 L14.3 11.974 C14.3 11.18 13.877 10.448 13.188 10.052 L10.383 8.432 L10.383 6.195 Q10.384 5.928 10.463 5.683 C10.589 5.288 10.859 4.946 11.228 4.733 L11.23 4.732 L11.26 4.71 Z M9.985 5.45 A2.2 2.2 0 0 0 9.855 6.2 L9.855 11.98 A2.22 2.22 0 0 0 10.967 13.902 L13.772 15.52 L13.772 17.76 Q13.771 18.026 13.693 18.273 C13.565 18.667 13.295 19.009 12.925 19.223 L12.895 19.243 A1.7 1.7 0 0 1 11.229 19.227 L6.223 16.337 C5.699 16.035 5.375 15.474 5.375 14.869 L5.375 9.089 A1.69 1.69 0 0 1 6.223 7.623 L9.986 5.45 Z"]]],
 ["Rovo Dev Agent",43.1,48,"#94c748","#101214",null,true,0.98,[24,24,["M10.142 5.977 A2.041 2.041 0 0 0 10.022 6.668 L10.022 12.001 A2.041 2.041 0 0 0 11.049 13.777 L11.628 14.11 L13.638 15.27 L13.638 17.338 A1.571 1.571 0 0 1 12.857 18.688 L12.829 18.706 A1.571 1.571 0 0 1 11.29 18.692 L7.492 16.499 L6.669 16.023 C6.185 15.745 5.885 15.228 5.885 14.669 L5.885 9.334 A1.561 1.561 0 0 1 6.669 7.98 L10.142 5.975 Z M12.858 5.307 L16.593 7.464 L17.479 7.975 C17.963 8.254 18.262 8.772 18.262 9.33 L18.262 14.665 C18.262 15.225 17.965 15.741 17.479 16.019 L14.006 18.024 A2.041 2.041 0 0 0 14.126 17.333 L14.126 11.998 A2.041 2.041 0 0 0 13.1 10.222 L12.459 9.853 L10.51 8.729 L10.51 6.662 A1.571 1.571 0 0 1 11.29 5.312 L11.319 5.293 A1.571 1.571 0 0 1 12.858 5.307 Z"]]],
 ["Search",48,48,"#dddee1","#101214",null,false,1,[24,24,["M10.76 17.176 A5.791 5.791 0 1 1 15.798 14.241 L19.201 17.644 L16.996 19.848 L13.587 16.44 A5.77 5.77 0 0 1 10.76 17.176 Z M10.486 7.806 L10.244 8.421 C9.9 9.295 9.728 9.733 9.411 10.061 C9.093 10.391 8.662 10.579 7.801 10.954 L7.431 11.114 L7.431 11.624 L7.801 11.784 C8.662 12.16 9.093 12.347 9.411 12.677 C9.728 13.006 9.901 13.443 10.244 14.317 L10.486 14.933 L10.996 14.933 L11.238 14.317 C11.582 13.443 11.754 13.006 12.072 12.677 C12.389 12.347 12.82 12.16 13.682 11.784 L14.05 11.624 L14.05 11.114 L13.681 10.954 C12.82 10.579 12.389 10.391 12.071 10.062 C11.754 9.732 11.582 9.296 11.238 8.422 L10.996 7.806 L10.486 7.806 Z"]]],
 ["Sourcetree",38.6,48,null,null,null,false,1,null],
 ["Statuspage",48,48,"#ffc716","#101214",null,false,1,[24,24,["M12 9.796 C10.076 9.796 8.204 10.628 6.676 11.914 Q6.438 12.141 6.201 12.141 C6.069 12.141 5.938 12.065 5.832 11.939 L3.908 9.771 C3.803 9.645 3.75 9.519 3.75 9.418 C3.75 9.267 3.83 9.141 3.987 8.989 C6.307 7.023 9.127 5.914 12 5.914 C14.873 5.914 17.693 7.023 20.013 8.989 C20.171 9.141 20.25 9.267 20.25 9.418 C20.25 9.518 20.197 9.645 20.092 9.771 L18.168 11.939 C18.062 12.065 17.93 12.141 17.798 12.141 Q17.562 12.141 17.324 11.914 C15.795 10.628 13.924 9.796 12 9.796 Z M12 17.914 C9.865 17.914 8.125 16.25 8.125 14.234 C8.125 12.216 9.865 10.552 12 10.552 C14.135 10.552 15.875 12.192 15.875 14.233 C15.875 16.274 14.135 17.913 12 17.913 Z"]]],
 ["Studio",48,48,"#dddee1","#101214",null,false,1,[24,24,["M10.594 18.563 L10.594 10.593 L18.563 10.593 L18.563 18.563 L10.594 18.563 Z M14.402 12.075 L14.239 12.504 C14.004 13.119 13.887 13.426 13.667 13.659 C13.447 13.892 13.147 14.027 12.547 14.297 L12.325 14.397 L12.325 14.754 L12.547 14.853 C13.147 15.123 13.447 15.258 13.667 15.491 C13.887 15.724 14.004 16.031 14.239 16.647 L14.402 17.075 L14.749 17.075 L14.912 16.646 C15.147 16.031 15.264 15.724 15.484 15.491 C15.704 15.258 16.004 15.123 16.604 14.853 L16.825 14.753 L16.825 14.396 L16.605 14.296 C16.004 14.027 15.704 13.892 15.484 13.659 C15.264 13.426 15.147 13.119 14.912 12.504 L14.748 12.075 L14.402 12.075 Z M14.813 7.195 L14.813 9.187 L9.188 9.187 L9.188 14.742 L5.438 12.585 L5.438 7.195 L10.125 4.5 L14.813 7.195 Z"]]],
 ["Talent",48,48,"#fb9700","#101214",null,false,1,[24,24,["M9.297 8.753 L11.574 3.68 L12.432 3.68 L14.709 8.753 L20.238 9.351 L20.503 10.167 L16.382 13.901 L17.522 19.343 L16.827 19.848 L12.003 17.082 L7.179 19.848 L6.484 19.343 L7.624 13.901 L3.503 10.168 L3.768 9.351 L9.297 8.753 Z M10.074 15.168 A3.6 3.6 0 0 0 11.85 15.651 L11.903 15.651 A3.6 3.6 0 0 0 13.789 15.103 L13.789 14.49 A1.857 1.857 0 0 0 10.074 14.49 L10.074 15.168 Z M11.932 12.034 A1.393 1.393 0 1 0 11.932 9.248 A1.393 1.393 0 0 0 11.932 12.034 Z"]]],
 ["Teams",48,48,"#dddee1","#101214",null,false,1,[24,24,["M8.06 11.25 A2.63 2.63 0 0 1 8.06 6 A2.63 2.63 0 1 1 8.06 11.25 Z M15.94 11.25 A2.63 2.63 0 0 1 15.94 6 A2.63 2.63 0 1 1 15.94 11.25 Z M16.11 12.56 A2.89 2.89 0 0 1 19 15.46 L19 18 L11.78 18 L13.44 14.33 A2.89 2.89 0 0 1 16.11 12.56 Z M5 15.63 A3.06 3.06 0 0 1 8.06 12.56 L8.5 12.56 A2.63 2.63 0 0 1 11.12 15.19 L9.81 18 L5 18 L5 15.63 Z"]]],
 ["Trello",48,48,"#1558bc","#fff",null,false,1,[24,24,["M9.39 18.23 L5.38 18.24 C4.85 18.24 4.43 17.81 4.43 17.29 L4.43 5.38 A0.95 0.95 0 0 1 5.38 4.43 L9.39 4.43 A0.95 0.95 0 0 1 10.34 5.38 L10.34 17.28 A0.95 0.95 0 0 1 9.39 18.23 Z M18.62 12.77 L14.61 12.77 C14.08 12.77 13.66 12.34 13.66 11.82 L13.66 5.38 A0.95 0.95 0 0 1 14.61 4.43 L18.62 4.43 A0.95 0.95 0 0 1 19.57 5.38 L19.57 11.82 A0.95 0.95 0 0 1 18.62 12.77 Z"]]],
];
const atlassianApps=new Map(atlassianAppData.map(([name,width,height,tile,glyph,outline,hex,scale,vector])=>[
 'Atlassian Apps: '+name,{name,width,height,tile,glyph,outline,hex,scale,vector},
]));
const atlassianSourcetree=atlassianApps.get('Atlassian Apps: Sourcetree');
libraryImageEntries.set('Atlassian Apps: Sourcetree',{
 ...atlassianSourcetree,sourceSize:true,url:diagramAssetBase+'atlassian/Sourcetree_Logo.svg',svg:true,
});
const atlassianWorkTypeData=[
 ["Blog",48,48,"#669DF1","#292A2E",null,false,1,[24,24,["M4 8 A2 2 0 0 1 6 6 L9 6 A2 2 0 0 1 11 8 L11 14 A4 4 0 0 1 7 18 L7 16.5 A2.5 2.5 0 0 0 9.5 14 L9.5 13 L6 13 A2 2 0 0 1 4 11 L4 8 Z M9.5 11.5 L9.5 8 A0.5 0.5 0 0 0 9 7.5 L6 7.5 A0.5 0.5 0 0 0 5.5 8 L5.5 11 A0.5 0.5 0 0 0 6 11.5 L9.5 11.5 Z M13 8 A2 2 0 0 1 15 6 L18 6 A2 2 0 0 1 20 8 L20 14 A4 4 0 0 1 16 18 L16 16.5 A2.5 2.5 0 0 0 18.5 14 L18.5 13 L15 13 A2 2 0 0 1 13 11 L13 8 Z M18.5 11.5 L18.5 8 A0.5 0.5 0 0 0 18 7.5 L15 7.5 A0.5 0.5 0 0 0 14.5 8 L14.5 11 A0.5 0.5 0 0 0 15 11.5 L18.5 11.5 Z"]]],
 ["Branch",48,48,"#669DF1","#292A2E",null,false,1,[24,24,["M8.25 6.5 A0.75 0.75 0 1 0 8.25 8 A0.75 0.75 0 0 0 8.25 6.5 Z M6 7.25 A2.25 2.25 0 1 1 9 9.372 L9 13 L7.5 13 L7.5 9.372 A2.25 2.25 0 0 1 6 7.25 Z M15.75 6.5 A0.75 0.75 0 1 0 15.75 8 A0.75 0.75 0 0 0 15.75 6.5 Z M13.5 7.25 A2.25 2.25 0 1 1 16.5 9.372 L16.5 14.25 A3.25 3.25 0 0 1 13.25 17.5 L10.372 17.5 A2.25 2.25 0 1 1 10.372 16 L13.25 16 A1.75 1.75 0 0 0 15 14.25 L15 9.372 A2.25 2.25 0 0 1 13.5 7.25 Z M8.25 16 A0.75 0.75 0 1 0 8.25 17.5 A0.75 0.75 0 0 0 8.25 16 Z"]]],
 ["Bug",48,48,"#F87168","#292A2E",null,false,1,[24,24,["M12 6.5 A1.5 1.5 0 0 0 10.5 8 L13.5 8 A1.5 1.5 0 0 0 12 6.5 Z M15 8.02 A1.5 1.5 0 0 1 15.761 8.392 L16.648 7.759 L17.565 5.695 L18.935 6.305 L17.991 8.43 A1.25 1.25 0 0 1 17.575 8.94 L16.25 9.886 L16.25 11 L19.5 11 L19.5 12.5 L16.25 12.5 L16.25 13.649 L17.4 14.607 A1.25 1.25 0 0 1 17.718 15.008 L18.92 17.415 L17.58 18.086 L16.4 15.726 L16 15.393 A4 4 0 0 1 12.25 18 L12.001 18 A4.25 4.25 0 0 1 8.062 15.342 L7.602 15.725 L6.422 18.085 L5.08 17.415 L6.282 15.008 A1.25 1.25 0 0 1 6.6 14.607 L7.75 13.649 L7.75 12.5 L4.5 12.5 L4.5 11 L7.75 11 L7.75 9.886 L6.425 8.94 C6.243 8.81 6.099 8.634 6.009 8.43 L5.065 6.305 L6.435 5.695 L7.352 7.759 L8.239 8.392 C8.447 8.202 8.71 8.07 9 8.02 L9 8 A3 3 0 0 1 15 8 L15 8.02 Z M14.75 14 L14.75 9.5 L9.25 9.5 L9.25 13.943 L9.285 14.169 A2.75 2.75 0 0 0 12 16.5 L12.249 16.5 A2.5 2.5 0 0 0 14.749 14 Z"]]],
 ["Calendar",48,48,"#F87168","#292A2E",null,false,1,[24,24,["M8.5 6.5 L7 6.5 A0.5 0.5 0 0 0 6.5 7 L6.5 10 L17.5 10 L17.5 7 A0.5 0.5 0 0 0 17 6.5 L15.5 6.5 L15.5 8.5 L14 8.5 L14 6.5 L10 6.5 L10 8.5 L8.5 8.5 L8.5 6.5 Z M6.5 11.5 L6.5 17 A0.5 0.5 0 0 0 7 17.5 L17 17.5 A0.5 0.5 0 0 0 17.5 17 L17.5 11.5 L6.5 11.5 Z M15.5 5 L17 5 A2 2 0 0 1 19 7 L19 17 A2 2 0 0 1 17 19 L7 19 A2 2 0 0 1 5 17 L5 7 A2 2 0 0 1 7 5 L8.5 5 L8.5 4 L10 4 L10 5 L14 5 L14 4 L15.5 4 L15.5 5 Z"]]],
 ["Changes",48,48,"#EED12B","#292A2E",null,false,1,[24,24,["M18.78 8.22 A0.75 0.75 0 0 1 18.78 9.28 L15.53 12.53 L14.47 11.47 L16.44 9.5 L6 9.5 L6 8 L16.44 8 L14.47 6.03 L15.53 4.97 L18.78 8.22 Z M7.56 14.5 L18 14.5 L18 16 L7.56 16 L9.53 17.97 L8.47 19.03 L5.22 15.78 A0.75 0.75 0 0 1 5.22 14.72 L8.47 11.47 L9.53 12.53 L7.56 14.5 Z"]]],
 ["Code",48,48,"#C97CF4","#292A2E",null,false,1,[24,24,["M8.315 18.445 L14.315 4.945 L15.685 5.555 L9.685 19.055 L8.315 18.445 Z M17.982 14 L15.057 11.855 L15.943 10.645 L19.693 13.395 A0.75 0.75 0 0 1 19.693 14.605 L15.943 17.355 L15.057 16.145 L17.982 14 Z M6.018 10 L8.944 12.145 L8.056 13.355 L4.306 10.605 A0.75 0.75 0 0 1 4.306 9.395 L8.056 6.645 L8.944 7.855 L6.018 10 Z"]]],
 ["Commit",48,48,"#EED12B","#292A2E",null,false,1,[24,24,["M11.25 9.354 L11.25 4 L12.75 4 L12.75 9.354 A2.751 2.751 0 0 1 12.75 14.647 L12.75 20 L11.25 20 L11.25 14.646 A2.751 2.751 0 0 1 11.25 9.354 Z M12 10.75 A1.25 1.25 0 1 0 12 13.25 A1.25 1.25 0 0 0 12 10.75 Z"]]],
 ["Database",48,48,"#C97CF4","#292A2E",null,false,1,[24,24,["M5 7 A2 2 0 0 1 7 5 L17 5 A2 2 0 0 1 19 7 L19 17 A2 2 0 0 1 17 19 L7 19 A2 2 0 0 1 5 17 L5 7 Z M7 6.5 A0.5 0.5 0 0 0 6.5 7 L6.5 10.5 L17.5 10.5 L17.5 7 A0.5 0.5 0 0 0 17 6.5 L7 6.5 Z M17.5 12 L12.75 12 L12.75 14 L17.5 14 L17.5 12 Z M17.5 15.5 L12.75 15.5 L12.75 17.5 L17 17.5 A0.5 0.5 0 0 0 17.5 17 L17.5 15.5 Z M11.25 17.5 L11.25 15.5 L6.5 15.5 L6.5 17 A0.5 0.5 0 0 0 7 17.5 L11.25 17.5 Z M6.5 14 L11.25 14 L11.25 12 L6.5 12 L6.5 14 Z"]]],
 ["Epic",48,48,"#C97CF4","#292A2E",null,false,1,[24,24,["M14.271 4.05 A0.75 0.75 0 0 1 14.75 4.75 L14.75 9.385 L17.897 10.015 A0.75 0.75 0 0 1 18.304 11.255 L10.554 19.755 A0.75 0.75 0 0 1 9.25 19.25 L9.25 14.615 L6.103 13.985 A0.75 0.75 0 0 1 5.696 12.745 L13.446 4.245 A0.75 0.75 0 0 1 14.27 4.05 Z M7.698 12.776 L10.75 13.386 L10.75 17.316 L16.302 11.226 L13.25 10.616 L13.25 6.686 L7.698 12.776 Z"]]],
 ["Idea",48,48,"#EED12B","#292A2E",null,false,1,[24,24,["M14 16.5 L10 16.5 L10 18 A0.5 0.5 0 0 0 10.5 18.5 L13.5 18.5 A0.5 0.5 0 0 0 14 18 L14 16.5 Z M12 5.5 C8.978 5.5 7.065 8.743 8.527 11.388 L9.535 13.21 C9.838 13.758 9.998 14.374 10 15 L14 15 A3.7 3.7 0 0 1 14.465 13.21 L15.473 11.388 C16.935 8.743 15.022 5.5 12 5.5 Z M15.5 18 A2 2 0 0 1 13.5 20 L10.5 20 A2 2 0 0 1 8.5 18 L8.5 15.012 A2.2 2.2 0 0 0 8.223 13.937 L7.215 12.114 C5.2 8.47 7.835 4 12 4 C16.164 4 18.8 8.47 16.785 12.114 L15.777 13.937 A2.2 2.2 0 0 0 15.5 15.012 L15.5 18 Z"]]],
 ["Improvement",48,48,"#4BCE97","#292A2E",null,false,1,[24,24,["M12.75 19 L11.25 19 L11.25 7.56 L7.53 11.28 L6.47 10.22 L11.47 5.22 A0.75 0.75 0 0 1 12.53 5.22 L17.53 10.22 L16.47 11.28 L12.75 7.56 L12.75 19 Z"]]],
 ["Incident",48,48,"#F87168","#292A2E",null,false,1,[24,24,["M12 5 A0.75 0.75 0 0 1 12.696 5.471 L14.896 10.971 L17.508 17.5 L19 17.5 L19 19 L5 19 L5 17.5 L6.492 17.5 L11.304 5.471 A0.75 0.75 0 0 1 12 5 Z M8.108 17.5 L15.892 17.5 L15.092 15.5 L8.908 15.5 L8.108 17.5 Z M9.508 14 L14.492 14 L13.692 12 L10.308 12 L9.508 14 Z M10.908 10.5 L13.092 10.5 L12 7.77 L10.908 10.5 Z"]]],
 ["New Feature",48,48,"#4BCE97","#292A2E",null,false,1,[24,24,["M12.75 5.5 L12.75 11.25 L18.5 11.25 L18.5 12.75 L12.75 12.75 L12.75 18.5 L11.25 18.5 L11.25 12.75 L5.5 12.75 L5.5 11.25 L11.25 11.25 L11.25 5.5 L12.75 5.5 Z"]]],
 ["Page",48,48,"#669DF1","#292A2E",null,false,1,[24,24,["M5 7 A2 2 0 0 1 7 5 L17 5 A2 2 0 0 1 19 7 L19 17 A2 2 0 0 1 17 19 L7 19 A2 2 0 0 1 5 17 L5 7 Z M7 6.5 A0.5 0.5 0 0 0 6.5 7 L6.5 17 A0.5 0.5 0 0 0 7 17.5 L17 17.5 A0.5 0.5 0 0 0 17.5 17 L17.5 7 A0.5 0.5 0 0 0 17 6.5 L7 6.5 Z M16 10 L8 10 L8 8.5 L16 8.5 L16 10 Z M14 13.5 L8 13.5 L8 12 L14 12 L14 13.5 Z"]]],
 ["Page Live Doc",48,48,"#E774BB","#292A2E",null,false,1,[24,24,["M19 7.5 L5 7.5 L5 6 L19 6 L19 7.5 Z M10 12.5 L5 12.5 L5 11 L10 11 L10 12.5 Z M10 18 L5 18 L5 16.5 L10 16.5 L10 18 Z M12.72 11.22 A0.75 0.75 0 0 1 13.51 11.05 L19.51 13.3 A0.75 0.75 0 0 1 19.43 14.73 L16.87 15.37 L16.23 17.93 A0.75 0.75 0 0 1 14.8 18.01 L12.55 12.01 A0.75 0.75 0 0 1 12.72 11.22 Z"]]],
 ["Problem",48,48,"#F87168","#292A2E",null,false,1,[24,24,["M6.343 6.343 A8 8 0 1 1 17.658 17.66 A8 8 0 0 1 6.343 6.343 Z M6.905 7.965 A6.5 6.5 0 0 0 16.035 17.095 L6.905 7.965 Z M16.597 7.404 A6.5 6.5 0 0 0 7.965 6.904 L17.095 16.034 A6.5 6.5 0 0 0 16.597 7.404 Z"]]],
 ["Pull Request",48,48,"#4BCE97","#292A2E",null,false,1,[24,24,["M8.25 6.5 A0.75 0.75 0 1 0 8.25 8 A0.75 0.75 0 0 0 8.25 6.5 Z M6 7.25 A2.25 2.25 0 1 1 9 9.372 L9 14.628 A2.251 2.251 0 1 1 7.5 14.628 L7.5 9.372 A2.25 2.25 0 0 1 6 7.25 Z M12 6.5 L13.75 6.5 A2.75 2.75 0 0 1 16.5 9.25 L16.5 14.628 A2.251 2.251 0 1 1 15 14.628 L15 9.25 C15 8.56 14.44 8 13.75 8 L12 8 L12 6.5 Z M8.25 16 A0.75 0.75 0 1 0 8.25 17.5 A0.75 0.75 0 0 0 8.25 16 Z M15.75 16 A0.75 0.75 0 1 0 15.75 17.5 A0.75 0.75 0 0 0 15.75 16 Z"]]],
 ["Question",48,48,"#C97CF4","#292A2E",null,false,1,[24,24,["M12 5.5 A6.5 6.5 0 1 0 12 18.5 A6.5 6.5 0 0 0 12 5.5 Z M4 12 A8 8 0 1 1 20 12 A8 8 0 0 1 4 12 Z M12 9 C11.414 9 11 9.414 11 10 L9.5 10 C9.5 8.586 10.586 7.5 12 7.5 C13.414 7.5 14.5 8.586 14.5 10 C14.5 11.133 13.787 11.706 13.338 12.058 C12.827 12.46 12.75 12.552 12.75 12.75 L12.75 13.5 L11.25 13.5 L11.25 12.75 C11.25 11.773 11.939 11.243 12.328 10.944 L12.412 10.879 C12.838 10.544 13 10.367 13 10 C13 9.414 12.586 9 12 9 Z M13 15.5 A1 1 0 1 1 11 15.5 A1 1 0 0 1 13 15.5 Z"]]],
 ["Story",48,48,"#4BCE97","#292A2E",null,false,1,[24,24,["M15.518 7 A0.5 0.5 0 0 0 15.018 6.5 L8.983 6.5 A0.5 0.5 0 0 0 8.483 7 L8.483 16.806 L12 14.333 L12.431 14.637 L15.518 16.806 L15.518 7 Z M17.018 18.202 A0.776 0.776 0 0 1 15.896 18.896 L15.797 18.836 L12 16.166 L8.204 18.836 A0.775 0.775 0 0 1 6.984 18.202 L6.984 7 A2 2 0 0 1 8.984 5 L15.019 5 A2 2 0 0 1 17.019 7 L17.018 18.202 Z"]]],
 ["Subtask",48,48,"#669DF1","#292A2E",null,false,1,[24,24,["M17.5 13.25 A0.5 0.5 0 0 0 17 12.75 L12.75 12.75 L12.75 17 A0.5 0.5 0 0 0 13.25 17.5 L17 17.5 A0.5 0.5 0 0 0 17.5 17 L17.5 13.25 Z M11.25 7 A0.5 0.5 0 0 0 10.75 6.5 L7 6.5 A0.5 0.5 0 0 0 6.5 7 L6.5 10.75 A0.5 0.5 0 0 0 7 11.25 L11.25 11.25 L11.25 7 Z M12.75 11.25 L17 11.25 A2 2 0 0 1 19 13.25 L19 17 A2 2 0 0 1 17 19 L13.25 19 A2 2 0 0 1 11.25 17 L11.25 12.75 L7 12.75 A2 2 0 0 1 5 10.75 L5 7 A2 2 0 0 1 7 5 L10.75 5 A2 2 0 0 1 12.75 7 L12.75 11.25 Z"]]],
 ["Task",48,48,"#669DF1","#292A2E",null,false,1,[24,24,["M5 7 A2 2 0 0 1 7 5 L17 5 A2 2 0 0 1 19 7 L19 17 A2 2 0 0 1 17 19 L7 19 A2 2 0 0 1 5 17 L5 7 Z M7 6.5 A0.5 0.5 0 0 0 6.5 7 L6.5 17 A0.5 0.5 0 0 0 7 17.5 L17 17.5 A0.5 0.5 0 0 0 17.5 17 L17.5 7 A0.5 0.5 0 0 0 17 6.5 L7 6.5 Z M16.326 9.48 L11.326 15.48 A0.75 0.75 0 0 1 10.174 15.48 L7.674 12.48 L8.826 11.52 L10.75 13.828 L15.174 8.52 L16.326 9.48 Z"]]],
 ["Whiteboard",48,48,"#6CC3E0","#292A2E",null,false,1,[24,24,["M13.162 6.177 C12.448 6.459 11.882 6.994 11.713 7.515 L10.287 7.052 C10.637 5.97 11.633 5.168 12.61 4.782 C13.553 4.41 14.858 4.292 15.7 5.157 C16.046 5.513 16.236 5.934 16.248 6.393 C16.259 6.83 16.108 7.22 15.925 7.537 C15.697 7.931 15.368 8.298 15.049 8.611 C16.515 8.475 17.766 8.85 18.47 9.745 C19.297 10.795 19.114 12.209 18.214 13.442 L17.002 12.558 C17.662 11.653 17.558 11.011 17.292 10.673 C16.987 10.286 16.197 9.916 14.768 10.161 C14.247 10.251 13.833 10.299 13.532 10.291 A1.4 1.4 0 0 1 12.995 10.181 A0.9 0.9 0 0 1 12.65 9.903 A0.85 0.85 0 0 1 12.486 9.408 A1.02 1.02 0 0 1 12.683 8.822 C12.76 8.71 12.854 8.607 12.939 8.522 C13.079 8.379 13.262 8.216 13.438 8.058 L13.539 7.968 C13.992 7.561 14.409 7.162 14.626 6.787 C14.728 6.609 14.75 6.495 14.749 6.433 C14.747 6.393 14.739 6.32 14.625 6.203 C14.425 5.999 13.909 5.882 13.161 6.177 Z M7.75 9.5 A2.25 2.25 0 1 0 7.75 14 A2.25 2.25 0 0 0 7.75 9.5 Z M4 11.75 A3.75 3.75 0 1 1 11.5 11.75 A3.75 3.75 0 0 1 4 11.75 Z M14.25 12.5 A0.75 0.75 0 0 1 14.893 12.864 L17.893 17.864 A0.75 0.75 0 0 1 17.25 19 L11.25 19 A0.75 0.75 0 0 1 10.607 17.864 L13.607 12.864 A0.75 0.75 0 0 1 14.25 12.5 Z M12.575 17.5 L15.925 17.5 L14.25 14.708 L12.575 17.5 Z"]]],
 ["Work Item",48,48,"#669DF1","#292A2E",null,false,1,[24,24,["M18.5 8 A0.5 0.5 0 0 0 18.1 7.51 L18 7.5 L6 7.5 A0.5 0.5 0 0 0 5.5 8 L5.5 16 A0.5 0.5 0 0 0 6 16.5 L18 16.5 A0.5 0.5 0 0 0 18.5 16 L18.5 8 Z M15.573 9.983 L11.573 14.733 A0.75 0.75 0 0 1 10.427 14.733 L8.427 12.358 L9.573 11.392 L11 13.085 L14.427 9.017 L15.573 9.983 Z M20 16 A2 2 0 0 1 18 18 L6 18 A2 2 0 0 1 4 16 L4 8 A2 2 0 0 1 6 6 L18 6 L18.204 6.01 A2 2 0 0 1 20 8 L20 16 Z"]]],
];
const atlassianWorkTypes=new Map(atlassianWorkTypeData.map(([name,width,height,tile,glyph,outline,hex,scale,vector])=>[
 'Atlassian Work Types: '+name,{name,width,height,tile,glyph,outline,hex,scale,vector},
]));
const atlassianLogos=new Map(atlassianLogoData.map(([name,width,height,tile,glyph,outline,hex,scale,id,word,layout,wordColor,brand,brandLayout,box])=>[
 'Atlassian Logos: '+name,{name,width,height,tile:tile==='none'?null:tile,glyph,outline,hex,scale,vector:atlassianLogoVectors[id],
 lockup:{word:atlassianLogoVectors[word],layout,wordColor,brand:brand?atlassianLogoVectors[brand]:null,brandLayout,box}},
]));
const atlassianVectorTemplates=new Map([...atlassianApps,...atlassianWorkTypes,...atlassianLogos]);
const atlassianPrimitiveData=[
 ["Avatar (Large)",96,96,"MM","#6554C0","none","#ffffff",46,true,false,true,"center"],
 ["Avatar (Main)",48,48,"MM","#0065FF","none","#ffffff",25,true,false,true,"center"],
 ["Avatar (Normal)",32,32,"MM","#36B37E","none","#ffffff",17,true,false,true,"center"],
 ["Avatar (Small)",24,24,"MM","#FFAB00","none","#ffffff",12,true,false,true,"center"],
 ["Avatar (Tiny)",16,16,"M","#FF5630","none","#ffffff",10,true,false,true,"center"],
 ["Container Avatar (Large)",40,40,"</>","#0065FF","none","#ffffff",14,false,true,true,"center"],
 ["Container Avatar (Medium)",32,32,"</>","#0065FF","none","#ffffff",12,false,true,true,"center"],
 ["Container Avatar (Small)",24,24,"</>","#0065FF","none","#ffffff",10,false,true,true,"center"],
 ["Dot Badge",10,10,"","#0065FF","none",null,0,true,false,false,null],
 ["Bold Badge",40,25,"13","#0065FF","none","#ffffff",18,false,true,true,"center"],
 ["Subtle Badge",40,25,"+1","#E3FCEF","none","#016745",18,false,true,false,"center"],
 ["Breadcrumb",360,25,"Atlassian / Atlassian Connect / atlassian-connect-js-extra","none","none","#596780",12,false,false,false,"left"],
 ["Button (Primary)",86,33,"Primary","#0057D8","none","#ffffff",12,false,true,false,"center"],
 ["Button (Standard)",86,33,"Standard","#F1F2F4","none","#596780",12,false,true,false,"center"],
 ["Button (Link)",86,33,"Link button","none","none","#0057D8",12,false,false,false,"center"],
 ["Checkbox (off)",12,12,"Text","#F0F2F5","#D8DCE3",null,12,false,true,false,"left"],
 ["Lozenge (state, subtle)",70,20,"DEFAULT",null,"#DFE1E6","#42526E",12,false,true,true,"center"],
 ["Lozenge (state, bold)",70,20,"DEFAULT","#DFE1E6","#DFE1E6","#42526E",12,false,true,true,"center"],
 ["Lozenge (success, subtle)",70,20,"SUCCESS",null,"#008364","#008364",12,false,true,true,"center"],
 ["Lozenge (success, bold)",70,20,"SUCCESS","#008364","#008364","#ffffff",12,false,true,true,"center"],
 ["Lozenge (problem, subtle)",70,20,"REMOVED",null,"#BA3200","#BA3200",12,false,true,true,"center"],
 ["Lozenge (problem, bold)",70,20,"REMOVED","#BA3200","#BA3200","#ffffff",12,false,true,true,"center"],
 ["Lozenge (current, subtle)",100,20,"IN PROGRESS",null,"#0057D8","#0057D8",12,false,true,true,"center"],
 ["Lozenge (current, bold)",100,20,"IN PROGRESS","#0057D8","#0057D8","#ffffff",12,false,true,true,"center"],
 ["Lozenge (new, subtle)",50,20,"NEW",null,"#6554C0","#6554C0",12,false,true,true,"center"],
 ["Lozenge (new, bold)",50,20,"NEW","#6554C0","#6554C0","#ffffff",12,false,true,true,"center"],
 ["Lozenge (moved, subtle)",60,20,"MOVED",null,"#FFAB00","#42526E",12,false,true,true,"center"],
 ["Lozenge (moved, bold)",60,20,"MOVED","#FFAB00","#FFAB00","#42526E",12,false,true,true,"center"],
 ["Tag",60,20,"Tag text","#F0F2F5","none","#596780",11,false,true,true,"center"],
 ["Tag link",60,20,"Tag link","#F0F2F5","none","#3384FF",11,false,true,true,"center"],
 ["Tooltip",65,20,"Tooltip","#172B4D","none","#ffffff",11,false,true,false,"center"],
];
const atlassianCheckboxOff='Atlassian: Checkbox (off)';
const atlassianCheckboxGroup='Atlassian: Checkbox group';
const atlassianCheckboxGroupTemplate={name:'Checkbox group',width:150,height:173,parts:[
 [0,0,150,20,'Selected coffees','none','none','#596780',11,true,true,false,null,true,2],
 ...['Espresso','Cappuccino','Flat white','Long black'].map((name,index)=>[
  10,30+25*index,12,12,name,'#f0f2f5','#d8dce3','#000000',12,true,false,true,'checkbox2',true,12,{labelOutside:true,checked:index===1||index===2,checkedFill:'#0057d8',atlassianCheckbox:true},
 ]),
 [0,140,60,33,'Add','#0057d8','none','#ffffff',14,false,false,true,null,true,2],
 [70,140,60,33,'Cancel','none','none','#596780',14,false,false,false,null,true,2],
]};
const atlassianStandaloneButtons=new Set(['Primary','Standard','Link'].map(name=>'Atlassian: Button ('+name+')'));
const isAtlassianTag=kind=>kind==='Atlassian: Tag'||kind==='Atlassian: Tag link';
const isAtlassianRemovableTag=kind=>kind==='Atlassian: Removable tag variant 1'||kind==='Atlassian: Removable tag link variant 1';
const isAtlassianLozenge=kind=>kind.startsWith('Atlassian: Lozenge (')&&!kind.startsWith('Atlassian: Lozenge (tooltip');
const atlassianBreadcrumb='Atlassian: Breadcrumb';
const atlassianPrimitives=new Map(atlassianPrimitiveData.map(([name,width,height,label,fill,stroke,color,size,ellipse,rounded,bold,align])=>[
 'Atlassian: '+name,{name,width,height,label,fill,stroke,color,size,ellipse,rounded,bold,align},
]));
const isAtlassianAvatar=kind=>kind.startsWith('Atlassian: Avatar (')||kind.startsWith('Atlassian: Container Avatar (');
const isAtlassianBadge=kind=>['Atlassian: Dot Badge','Atlassian: Bold Badge','Atlassian: Subtle Badge'].includes(kind);
const atlassianAvatars=new Map([
 ['Available','#6554c0','#36b37e',''],
 ['Away','#ffab00','#7a869a','M25 58V42H75V58Z'],
 ['Do not disturb','#0065ff','#ff5630','M38 26.7L73.2 62L62 73.2L26.7 38Z'],
].map(([state,fill,badge,symbol])=>[
 'Atlassian: Avatar ('+state+')',{name:'Avatar ('+state+')',width:32,height:32,label:'MM',fill,badge,symbol,color:'#ffffff',size:17,bold:true,ellipse:true},
]));
const atlassianAlertPath='M43.37 3.83A7.6 7.6 0 0 1 56.57 3.83L99.17 75.83A6.5 6.5 0 0 1 92.67 85.13H6.17A7 7 0 0 1 1.17 74.83ZM44.17 24.33L45.97 54.53H54.17L55.67 24.33ZM43.67 66.33A6.5 6.5 0 0 0 56.67 66.33A6.5 6.5 0 0 0 43.67 66.33Z';
const atlassianBanners=new Map([
 ['Warning','#ffab00','#172b4c','More information? See the recovery process documentation.'],
 ['Error','#de350a','#ffffff','A database error has occurred. Please reload the page.'],
].map(([type,fill,color,label])=>[
 'Atlassian: Banner ('+type+')',{name:'Banner',width:625,height:50,label,fill,color,size:12,align:'left',banner:true},
]));
const atlassianTemplate=kind=>atlassianPrimitives.get(kind)||atlassianAvatars.get(kind)||atlassianBanners.get(kind);
const atlassianCompositeData=[
 ["Button (Primary)",1,111,33,[[25,0,86,33,"Pay now","#0057D8","none","#ffffff",12,false,false,true,null,true,4],[0,9,14,14,"","#008465","none",null,12,false,false,false,"atlassian-checkbox",false,4]]],
 ["Button (Standard)",1,140,33,[[25,0,115,33,"Create Group","#F1F2F4","none","#596780",12,false,false,true,null,true,4],[0,9,14,14,"","#008465","none",null,12,false,false,false,"atlassian-checkbox",false,4]]],
 ["Button (Link)",1,150,33,[[25,0,125,33,"Visit documentation","none","none","#0057D8",12,true,false,false,null,true,4],[0,9,14,14,"","#008465","none",null,12,false,false,false,"atlassian-checkbox",false,4]]],
 ["Button (Primary)",2,105,33,[[25,0,80,33,"Submit","#0057D8","none","#ffffff",12,false,false,true,null,true,4],[0,9,14,14,"","#BA3200","none",null,12,false,false,false,"atlassian-close",false,4]]],
 ["Button (Standard)",2,80,33,[[25,0,55,33,"Done","#F1F2F4","none","#596780",12,false,false,true,null,true,4],[0,9,14,14,"","#BA3200","none",null,12,false,false,false,"atlassian-close",false,4]]],
 ["Button (Link)",2,100,33,[[25,0,75,33,"Click here","none","none","#0057D8",12,true,false,false,null,true,4],[0,9,14,14,"","#BA3200","none",null,12,false,false,false,"atlassian-close",false,4]]],
 ["Button (dropdown)",1,140,33,[[0,0,140,33,"Dropdown button","#F1F2F4","none","#596780",12,true,false,true,null,true,10],[120,13.5,12,6,"","#596780","none",null,12,false,false,false,"triangle",false,4]]],
 ["Button (label only)",1,80,33,[[0,0,80,33,"Label only","#F1F2F4","none","#596780",12,false,false,true,null,true,4]]],
 ["Button (icon and label)",1,120,33,[[0,0,120,33,"Icon and label","#F1F2F4","none","#596780",12,true,false,true,null,true,26],[10,10.5,12,12,"","#596780","none","#ffffff",12,true,false,false,"mxgraph.mscae.intune.subscription_portal",false,5]]],
 ["Button (icon only)",1,32,33,[[0,0,32,33,"","#F1F2F4","none","#596780",12,true,false,true,null,false,26],[10,10.5,12,12,"","#596780","none","#ffffff",12,true,false,false,"mxgraph.mscae.intune.subscription_portal",false,5]]],
 ["Button (subtle)",1,80,33,[[0,0,80,33,"Subtle","none","none","#596780",12,true,false,true,null,true,26],[10,10.5,12,12,"","#596780","none","#ffffff",12,true,false,false,"mxgraph.mscae.intune.subscription_portal",false,5]]],
 ["Button (disabled)",1,110,33,[[0,0,110,33,"Disabled button","#F1F2F4","none","#A5ADBA",12,false,false,true,null,true,4]]],
 ["Button (compact)",1,133,33,[[0,0,86,33,"Compact","#F1F2F4","none","#596780",12,false,false,true,null,true,4],[107,13,6,6,"","#596780","none",null,12,false,false,false,"ellipse",false,4],[117,13,6,6,"","#596780","none",null,12,false,false,false,"ellipse",false,4],[127,13,6,6,"","#596780","none",null,12,false,false,false,"ellipse",false,4]]],
 ["Inline message with subtitle",1,230,63,[[0,0,20,20,"i","#403294","none","#ffffff",14,false,true,false,"ellipse",true,4],[0,30,230,33,"Log in to learn about Confluence","#ffffff","#DFE1E5","#000000",12,true,false,true,null,true,20,{radius:.99,strokeWidth:1,shadow:true,wrap:true,captionStyles:[["Log in",{fill:"#0057d8"}]]}],[30,0,200,20,"Want more information?","none","none","#596780",11,true,false,false,null,true,2,{wrap:true}]]],
 ["Lozenge (tooltip)",1,120,50,[[0,0,120,20,"Yeah, progress!","#172B4D","#172B4D","#ffffff",12,false,false,true,null,true,4,{radius:3,strokeWidth:2,font:"Arial"}],[10,30,100,20,"IN PROGRESS",null,"#0057D8","#0057D8",12,false,true,true,null,true,4,{radius:3,strokeWidth:2,font:"Arial"}]]],
 ["Lozenge (tooltip)",2,120,50,[[25,0,70,20,"SUCCESS",null,"#008364","#008364",12,false,true,true,null,true,4,{radius:3,strokeWidth:2,font:"Arial"}],[0,30,120,20,"Don't stop believin'","#172B4D","#172B4D","#ffffff",12,false,false,true,null,true,4,{radius:3,strokeWidth:2,font:"Arial"}]]],
 ["Removable tag",1,100,20,[[0,0,100,20,"Removable tag","#F0F2F5","none","#596780",11,true,true,true,null,true,3,{radius:2,font:"Arial",wrap:true}],[89,7,6,6,"",null,"#596780",null,12,false,false,false,"x",false,4,{strokeWidth:2}]]],
 ["Removable tag link",1,130,20,[[0,0,130,20,"Removable tag link","#F0F2F5","none","#3384FF",11,true,true,true,null,true,3,{radius:2,font:"Arial",wrap:true}],[119,7,6,6,"",null,"#596780",null,12,false,false,false,"x",false,4,{strokeWidth:2}]]],
 ["Text field",1,290,58,[[0,0,240,20,"Name*","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial","captionStyles":[["*",{"fill":"#ff0000","baseline-shift":"super","font-size":8}]]}],[0,25,290,33,"Messina Cake","#ffffff","#4C9AFF","#000000",12,true,false,true,null,true,5,{"radius":2.9699999999999998,"strokeWidth":2,"font":"Arial"}]]],
 ["Password field",1,290,58,[[0,0,240,20,"Password*","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial","captionStyles":[["*",{"fill":"#ff0000","baseline-shift":"super","font-size":8}]]}],[0,25,290,33,"••••••••","#ffffff","#4C9AFF","#000000",12,true,false,true,null,true,5,{"radius":2.9699999999999998,"strokeWidth":2,"font":"Arial"}]]],
 ["Compact text field",1,290,58,[[0,0,240,20,"Project name","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial"}],[0,25,290,33,"Watermelon Squad","#F7F8F9","#DEE1E6","#000000",12,true,false,true,null,true,5,{"radius":2.9699999999999998,"strokeWidth":2,"font":"Arial"}]]],
 ["Text field",2,290,65,[[0,0,240,20,"Project name","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial"}],[0,25,290,40,"Watermelon Squad","#F7F8F9","#DEE1E6","#000000",12,true,false,true,null,true,5,{"radius":3.5999999999999996,"strokeWidth":2,"font":"Arial"}]]],
 ["Compact text field",2,290,58,[[0,0,240,20,"Location","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial"}],[0,25,290,33,"","#ffffff","#4C9AFF","#000000",12,true,false,true,null,true,5,{"radius":2.9699999999999998,"strokeWidth":2,"font":"Arial"}]]],
 ["Text field",3,290,65,[[0,0,240,20,"Location","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial"}],[0,25,290,40,"","#ffffff","#4C9AFF","#000000",12,true,false,true,null,true,5,{"radius":3.5999999999999996,"strokeWidth":2,"font":"Arial"}]]],
 ["Compact text field",3,290,58,[[0,0,240,20,"Details","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial"}],[0,25,290,33,"eg. ATP, VOSS etc","#F7F8F9","#DEE1E6","#596780",12,true,false,true,null,true,5,{"radius":2.9699999999999998,"strokeWidth":2,"font":"Arial"}]]],
 ["Text field",4,290,65,[[0,0,240,20,"Details","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial"}],[0,25,290,40,"eg. ATP, VOSS etc","#F7F8F9","#DEE1E6","#596780",12,true,false,true,null,true,5,{"radius":3.5999999999999996,"strokeWidth":2,"font":"Arial"}]]],
 ["Text field with placeholder text",1,290,58,[[0,0,240,20,"Form label","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial"}],[0,25,290,33,"Banana bread","#F7F8F9","#DEE1E6","#596780",12,true,false,true,null,true,5,{"radius":2.9699999999999998,"strokeWidth":2,"font":"Arial"}]]],
 // Draw.io v31.4.2 Sidebar-Atlassian.js field tooltip examples.
 ["Text field with tooltip",1,480,80,[
  [0,0,240,20,"Selected help","none","none","#596780",11,true,true,false,null,true,2,{font:"Arial"}],
  [0,25,290,33,"","#ffffff","#4C9AFF","#000000",12,true,false,true,null,true,5,{font:"Arial",radius:2.97,strokeWidth:2}],
  [300,0,180,80,"Not great\nThe best password is hard to guess. Try again.","#ffffff","#DFE1E5","#000000",12,true,false,true,null,true,15,{font:"Arial",radius:.8,strokeWidth:1,shadow:true,wrap:true,vertical:"top",top:10,captionStyles:[["Not great",{"font-weight":"700"}]]}],
 ]],
 ["Text field with tooltip",2,500,60,[
  [0,0,240,20,"Hover Icon Help","none","none","#596780",11,true,true,false,null,true,2,{font:"Arial"}],
  [0,25,290,33,"Sally Hanson","#ffffff","#4C9AFF","#000000",12,true,false,true,null,true,5,{font:"Arial",radius:2.97,strokeWidth:2}],
  [256,32.5,18,18,"i","#6554C0","none","#ffffff",12,false,true,false,"ellipse",true,2,{font:"Arial"}],
  [300,0,200,60,"Some issues are not available due to the field configuration.","#ffffff","#DFE1E5","#000000",12,true,false,true,null,true,15,{font:"Arial",radius:.6,strokeWidth:1,shadow:true,wrap:true,vertical:"top",top:10,captionStyles:[["field configuration.",{fill:"#4c9aff"}]]}],
 ]],
 ["Text field",5,290,58,[[0,0,240,20,"Your name","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial"}],[0,25,290,33,"Sally Lu","#F7F8F9","#DEE1E6","#596780",12,true,false,true,null,true,5,{"font":"Arial","radius":2.9699999999999998,"strokeWidth":2}]]],
 ["Text field with required fields",1,290,58,[[0,0,240,20,"Requirements*","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial","captionStyles":[["*",{"fill":"#ff0000","baseline-shift":"super","font-size":8}]]}],[0,25,290,33,"Design, eating, drinking","#F7F8F9","#DEE1E6","#596780",12,true,false,true,null,true,5,{"font":"Arial","radius":2.9699999999999998,"strokeWidth":2}]]],
 ["Disabled text field",1,290,58,[[0,0,240,20,"Guests","none","none","#B3BAC5",11,true,true,false,null,true,2,{"font":"Arial"}],[0,25,290,33,"Kris Wesley","#F7F8F9","#DEE1E6","#B3BAC5",12,true,false,true,null,true,5,{"font":"Arial","radius":2.9699999999999998,"strokeWidth":2}]]],
 // Draw.io v31.4.2 Sidebar-Atlassian.js disabled field form.
 ["Disabled text field",2,370,543,[
  [0,0,240,20,"Create a project","none","none","#172B4C",18,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [0,25,370,45,"Projects are where your repositories live. They are containers you can group similar repositories in for better code organisations.","none","none","#000000",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"vertical":"top","top":2}],
  [0,70,240,20,"Project name*","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1,"captionStyles":[["*",{"fill":"#ff0000","baseline-shift":"super","font-size":8}]]}],
  [0,95,290,40,"Waremelon","#ffffff","#4C9AFF","#000000",12,true,false,true,null,true,5,{"font":"Arial","strokeWidth":2,"radius":3.5999999999999996}],
  [0,145,240,20,"Key*","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1,"captionStyles":[["*",{"fill":"#ff0000","baseline-shift":"super","font-size":8}]]}],
  [250,145,40,20,"BETA","#CCE0FF","none","#4C9AFF",11,false,true,true,null,true,2,{"font":"Arial","strokeWidth":1,"radius":3}],
  [0,170,290,40,"Stash","#F7F8F9","#DEE1E6","#596780",12,true,false,true,null,true,5,{"font":"Arial","strokeWidth":2,"radius":3.5999999999999996}],
  [0,220,240,20,"Description","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [0,245,360,115,"What is important for people to know?","#F7F8F9","#DEE1E6","#596780",12,true,false,true,null,true,5,{"font":"Arial","strokeWidth":2,"vertical":"top","top":2,"radius":4.6000000000000005}],
  [0,380,240,20,"Project permissions","none","none","#172B4C",14,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [0,400,240,20,"User access","none","none","#172B4C",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [10,429,12,12,"Read and write","#F0F2F5","#D8DCE3","#000000",12,true,false,false,"radioButton2",true,10,{"font":"Arial","strokeWidth":4,"atlassianRadio":true,"labelOutside":true,"checked":true}],
  [10,450,12,12,"Read only","#F0F2F5","#D8DCE3","#000000",12,true,false,true,"radioButton2",true,10,{"font":"Arial","strokeWidth":1,"radius":1.7999999999999998,"atlassianRadio":true,"labelOutside":true,"checked":false}],
  [10,470,12,12,"None","#F0F2F5","#D8DCE3","#000000",12,true,false,true,"radioButton2",true,10,{"font":"Arial","strokeWidth":1,"radius":1.7999999999999998,"atlassianRadio":true,"labelOutside":true,"checked":false}],
  [0,510,60,33,"Publish","#0057D8","none","#ffffff",14,false,false,true,null,true,2,{"font":"Arial","strokeWidth":1,"radius":4.95}],
  [70,510,60,33,"Cancel","none","none","#596780",14,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
 ]],
 ["Error message field",1,300,65,[[0,0,240,20,"Email","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial"}],[0,25,300,40,"shrugg#atlassian.com","#ffffff","#FFAB00","#000000",12,true,false,true,null,true,5,{"font":"Arial","radius":3.5999999999999996,"strokeWidth":2}],[270,35,20,20,"","#FFAB00","none",null,12,false,false,false,"atlassian-alert",false,4]]],
 ["Error message field",2,510,68,[[0,0,240,20,"Email","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial"}],[0,25,300,40,"shrugg#atlassian.com","#ffffff","#4C9AFF","#000000",12,true,false,true,null,true,5,{"font":"Arial","radius":3.5999999999999996,"strokeWidth":2}],[270,35,20,20,"","#FFAB00","none",null,12,false,false,false,"atlassian-alert",false,4],[310,22,200,46,"Please enter a valid address.","#ffffff","#DFE1E5","#000000",12,false,false,true,null,true,4,{"font":"Arial","radius":4.14,"strokeWidth":1,"shadow":true}]]],
];
const atlassianComposites=new Map(atlassianCompositeData.map(([name,variant,width,height,parts])=>[
 'Atlassian: '+name+' variant '+variant,{name,width,height,parts},
]));
// Editable composites from the pinned Atlassian sidebar.
const atlassianAvatarSelects=new Map([
 // Draw.io v31.4.2 declares a 390 px thumbnail height. The inserted cells span 450 px.
 ["Multi-select",270,450,[
  [0,0,150,20,"Selecting time zones","none","none","#596780",11,true,false,false,null,true,2,{font:"Arial",wrap:true}],
  [0,25,270,33,"","#ffffff","#4C9AFF","#000000",12,true,false,true,null,false,30,{strokeWidth:2,radius:2.97}],
  [246,38.5,10,7,"","#0A1E43","none","#000000",14,true,false,false,"inline-edit-path",false,2,{path:"M10 0L10 2.45L5 7L0 2.45L0 0L5 4.55Z"}],
  [5,31.5,70,20,"Alaska","#ECEDF1","none","#000000",11,true,false,true,null,true,4,{radius:1.8,font:"Arial"}],
  [61,38.5,7,7,"","none","#58667F","#000000",12,false,false,false,"inline-edit-path",false,2,{strokeWidth:2,path:"M0 0L7 7M7 0L0 7"}],
  [0,60,270,390,"PACIFIC TIME ZONE\nCalifornia\nNevada\nOregon\n\nWashington\n\nMOUNTAIN TIME ZONE\n\nArizona\n\nColorado\n\nIdaho\n\nMontana\n\nNebraska\n\nNevada","#ffffff","#DFE1E5","#000000",12,true,false,true,null,true,20,{radius:2.7,strokeWidth:1,shadow:true,wrap:true,vertical:"top",top:17,font:"Arial",captionStyles:[["PACIFIC TIME ZONE",{fill:"#596780","font-weight":700}],["MOUNTAIN TIME ZONE",{fill:"#596780","font-weight":700}]]}],
  [0,101,270,33,"","#000000","none","#000000",12,false,false,false,null,false,2,{opacity:0.1}],
 ]],
 ["Multi-select with avatars",340,320,[[0,0,150,20,"Assignee","none","none","#596780",11,true,false,false,null,true,2,null],[0,25,340,33,"","#ffffff","#4C9AFF","#000000",12,true,false,true,null,false,32,{"strokeWidth":2,"radius":2.97}],[5,31.5,95,20,"Maryanne","#ECEDF1","none","#000000",11,true,false,true,null,true,25,{"strokeWidth":2,"radius":10}],[86,38.5,7,7,"","none","#58667F","#000000",12,false,false,false,"x",false,2,{"strokeWidth":2}],[0,31.5,20,20,"","none","#253858","#ffffff",12,true,false,false,"user",false,12,{"iosIcon":"User","labelOutside":true,"email":true}],[105,31.5,95,20,"Lisa Hill","#ECEDF1","none","#000000",11,true,false,true,null,true,25,{"strokeWidth":2,"radius":10}],[186,38.5,7,7,"","none","#58667F","#000000",12,false,false,false,"x",false,2,{"strokeWidth":2}],[100,31.5,20,20,"","none","#253858","#ffffff",12,true,false,false,"user",false,12,{"iosIcon":"User","labelOutside":true,"email":true}],[0,60,340,260,"","#ffffff","#DFE1E5","#000000",12,false,false,true,null,false,2,{"shadow":true,"radius":2.6}],[0,70,270,33,"SUGGESTIONS","none","none","#596780",11,true,true,false,null,true,22,null],[0,101,340,33,"","#000000","none","#000000",12,false,false,false,null,false,2,{"opacity":0.1}],[20,105,24,24,"Justin Case jscase@atlassian.com","none","#253858","#000000",12,true,false,false,"user",true,7,{"iosIcon":"User","labelOutside":true,"email":true}],[0,145,270,33,"ALL USERS","none","none","#596780",11,true,true,false,null,true,22,null],[20,178,24,24,"Sam Samuels ssamuels@atlassian.com","none","#253858","#000000",12,true,false,false,"user",true,7,{"iosIcon":"User","labelOutside":true,"email":true}],[20,211,24,24,"Leana Stevens lstevens@atlassian.com","none","#253858","#000000",12,true,false,false,"user",true,7,{"iosIcon":"User","labelOutside":true,"email":true}],[20,244,24,24,"Casey Chambers cchambers@atlassian.com","none","#253858","#000000",12,true,false,false,"user",true,7,{"iosIcon":"User","labelOutside":true,"email":true}],[20,277,24,24,"Paige Turner pturner@atlassian.com","none","#253858","#000000",12,true,false,false,"user",true,7,{"iosIcon":"User","labelOutside":true,"email":true}]]],
].map(([name,width,height,parts])=>['Atlassian: '+name,{name,width,height,parts}]));
// Grouped button geometry from the pinned Atlassian sidebar.
// Draw.io v31.4.2 Sidebar-Atlassian.js Single select templates.
const atlassianSingleSelects=new Map([
 ["Atlassian: Single select (Sprint)",{name:"Single select",width:340,height:320,parts:[
  [0,0,150,20,"Sprint","none","none","#596780",11,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [0,25,340,33,"ver","#ffffff","#4C9AFF","#000000",12,true,false,true,null,true,5,{"font":"Arial","strokeWidth":2,"radius":2.9699999999999998}],
  [312,34.5,14,14,"","#97A0AF","none","#000000",12,false,false,false,"atlassian-close",false,2,{"font":"Arial","strokeWidth":1}],
  [0,60,340,260,"SUGGESTIONS\nVertigo Jim (Future sprint)\nVertigo Logos 1 (Active sprint)\nALL SPRINTS\nFusion Vertigo S20 (Active sprint in Fusion)\nVertigo CI Sprint 4 (Active sprint in Ninja verti...\nVertigo JIM SA (Active sprint in Dalek)\nVertigo Logos 2 (Active sprint in Dalek)","#ffffff","#DFE1E5","#000000",12,true,false,true,null,true,20,{"font":"Arial","strokeWidth":1,"captionStyles":[["SUGGESTIONS",{"font-weight":700,"fill":"#596780"},0],["Ver",{"font-weight":700},12],["(Future sprint)",{"fill":"#596780"},24],["Ver",{"font-weight":700},40],["(Active sprint)",{"fill":"#596780"},56],["ALL SPRINTS",{"font-weight":700,"fill":"#596780"},72],["Ver",{"font-weight":700},91],["(Active sprint in Fusion)",{"fill":"#596780"},103],["Ver",{"font-weight":700},129],["(Active sprint in Ninja verti...",{"fill":"#596780"},149],["Ver",{"font-weight":700},182],["(Active sprint in Dalek)",{"fill":"#596780"},197],["Ver",{"font-weight":700},222],["(Active sprint in Dalek)",{"fill":"#596780"},238]],"wrap":true,"vertical":"top","top":17,"radius":2.6,"shadow":true}],
  [0,129,340,33,"","#000000","none","#000000",20,false,false,false,null,false,2,{"font":"Arial","strokeWidth":1,"opacity":0.1}],
 ]}],
 ["Atlassian: Avatar single select",{name:"Avatar single select",width:340,height:470,parts:[
  [0,0,150,20,"Assignee","none","none","#596780",11,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [0,25,340,33,"","#ffffff","#4C9AFF","#000000",12,true,false,true,null,false,30,{"font":"Arial","strokeWidth":2,"radius":2.9699999999999998}],
  [310,34,15,15,"","none","#243759","#000000",12,false,false,false,"mxgraph.ios7.icons.looking_glass",false,2,{"font":"Arial","strokeWidth":2,"iosIcon":"Looking Glass"}],
  [0,60,340,410,"","#ffffff","#DFE1E5","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1,"radius":3.4,"shadow":true}],
  [0,70,270,33,"SUGGESTIONS","none","none","#596780",11,true,true,false,null,true,20,{"font":"Arial","strokeWidth":1}],
  [0,101,340,33,"","#000000","none","#000000",12,false,false,false,null,false,2,{"font":"Arial","strokeWidth":1,"opacity":0.1}],
  [20,105,24,24,"Marianne Nguyen mnguyen@atlassian.com","none","#253858","#000000",12,true,false,false,"mxgraph.ios7.icons.user",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["mnguyen@atlassian.com",{"fill":"#596780"},16]],"labelOutside":true,"iosIcon":"User"}],
  [0,145,270,33,"ALL USERS","none","none","#596780",11,true,true,false,null,true,20,{"font":"Arial","strokeWidth":1}],
  [20,178,24,24,"Sam Samuels ssamuels@atlassian.com","none","#253858","#000000",12,true,false,false,"mxgraph.ios7.icons.user",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["ssamuels@atlassian.com",{"fill":"#596780"},12]],"labelOutside":true,"iosIcon":"User"}],
  [20,211,24,24,"Leana Stevens lstevens@atlassian.com","none","#253858","#000000",12,true,false,false,"mxgraph.ios7.icons.user",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["lstevens@atlassian.com",{"fill":"#596780"},14]],"labelOutside":true,"iosIcon":"User"}],
  [20,244,24,24,"Casey Chambers cchambers@atlassian.com","none","#253858","#000000",12,true,false,false,"mxgraph.ios7.icons.user",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["cchambers@atlassian.com",{"fill":"#596780"},15]],"labelOutside":true,"iosIcon":"User"}],
  [20,277,24,24,"Paige Turner pturner@atlassian.com","none","#253858","#000000",12,true,false,false,"mxgraph.ios7.icons.user",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["pturner@atlassian.com",{"fill":"#596780"},13]],"labelOutside":true,"iosIcon":"User"}],
  [20,310,24,24,"Marianne Nguyen mnguyen@atlassian.com","none","#253858","#000000",12,true,false,false,"mxgraph.ios7.icons.user",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["mnguyen@atlassian.com",{"fill":"#596780"},16]],"labelOutside":true,"iosIcon":"User"}],
  [20,343,24,24,"Casey Chambers cchambers@atlassian.com","none","#253858","#000000",12,true,false,false,"mxgraph.ios7.icons.user",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["cchambers@atlassian.com",{"fill":"#596780"},15]],"labelOutside":true,"iosIcon":"User"}],
  [20,376,24,24,"Sebastian Philip Cloud spcloud@atlassian.com","none","#253858","#000000",12,true,false,false,"mxgraph.ios7.icons.user",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["spcloud@atlassian.com",{"fill":"#596780"},23]],"labelOutside":true,"iosIcon":"User"}],
  [20,409,24,24,"Leana Stevens lstevens@atlassian.com","none","#253858","#000000",12,true,false,false,"mxgraph.ios7.icons.user",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["lstevens@atlassian.com",{"fill":"#596780"},14]],"labelOutside":true,"iosIcon":"User"}],
  [20,442,24,24,"Justin Case jcase@atlassian.com","none","#253858","#000000",12,true,false,false,"mxgraph.ios7.icons.user",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["jcase@atlassian.com",{"fill":"#596780"},12]],"labelOutside":true,"iosIcon":"User"}],
 ]}],
 ["Atlassian: Single select (grouped)",{name:"Single select (grouped)",width:360,height:260,parts:[
  [0,0,150,20,"Issue","none","none","#596780",11,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [0,25,360,33,"IR-83","#ffffff","#4C9AFF","#000000",12,true,false,true,null,true,5,{"font":"Arial","strokeWidth":2,"radius":2.9699999999999998}],
  [332,34.5,14,14,"","#97A0AF","none","#000000",12,false,false,false,"atlassian-close",false,2,{"font":"Arial","strokeWidth":1}],
  [0,60,360,200,"","#ffffff","#DFE1E5","#596780",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1,"vertical":"top","top":5,"radius":2,"shadow":true}],
  [20,75,140,20,"HISTORY SEARCH","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [160,75,200,20,"(Showing 1 of 1 matching issues)","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [20,105,20,20,"IR-83 Integration inject select issue from core board...","#00A8E5","none","#596780",12,true,false,false,"ellipse",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["IR-83",{"font-weight":700},0]],"labelOutside":true}],
  [26,110,8,10,"","#ffffff","none","#000000",12,false,false,false,"atlassian-location",false,2,{"font":"Arial","strokeWidth":1}],
  [20,150,140,20,"CURRENT SEARCH","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [160,150,200,20,"(Showing 1 of 1 matching issues)","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [20,180,20,20,"IR-83 Integration inject select issue from core board...","#00A8E5","none","#596780",12,true,false,false,"ellipse",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["IR-83",{"font-weight":700},0]],"labelOutside":true}],
  [26,185,8,10,"","#ffffff","none","#000000",12,false,false,false,"atlassian-location",false,2,{"font":"Arial","strokeWidth":1}],
  [0,210,360,10,"","none","#DFE1E5","#000000",12,false,false,false,"line",false,2,{"font":"Arial","strokeWidth":2}],
  [20,230,140,20,"IR-83 (Enter issue key)","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"captionStyles":[["IR-83",{"font-weight":700,"fill":"#000000"},0]],"wrap":true}],
 ]}],
 ["Atlassian: Single select (Epic link)",{name:"Single select",width:360,height:380,parts:[
  [0,0,150,20,"Epic link","none","none","#596780",11,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [0,25,360,33,"Vertiga: Misc","#ffffff","#4C9AFF","#000000",12,true,false,true,null,true,5,{"font":"Arial","strokeWidth":2,"radius":2.9699999999999998}],
  [332,34.5,14,14,"","#97A0AF","none","#000000",12,false,false,false,"atlassian-close",false,2,{"font":"Arial","strokeWidth":1}],
  [0,60,360,320,"","#ffffff","#DFE1E5","#596780",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1,"vertical":"top","top":5,"radius":3.2,"shadow":true}],
  [20,75,140,20,"SUGGESTIONS","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [20,100,330,20,"1-click invite phase 1 (SW-3033)","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [20,125,330,20,"ADV - Editable detail review (SW-3033)","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [20,150,330,20,"Bugfix and warranty (SW-3033)","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [20,175,330,20,"Build test release (SW-3033)","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [20,200,330,20,"Burnup chart (SW-3033)","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [20,225,330,20,"Design debt (SW-3033)","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [20,250,330,20,"Engineering health (SW-3033)","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [20,275,330,20,"Feature flag service (SW-3033)","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [20,300,330,20,"Indy ranking (SW-3033)","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [0,330,360,10,"","none","#DFE1E5","#000000",12,false,false,false,"line",false,2,{"font":"Arial","strokeWidth":2}],
  [20,346,210,20,"Showing 30 of 3049 matching epics","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [230,350,12,12,"Show done epics","#F0F2F5","#D8DCE3","#000000",12,true,false,true,"checkbox2",true,10,{"font":"Arial","strokeWidth":1,"radius":1.7999999999999998,"labelOutside":true,"atlassianCheckbox":true,"checkedFill":"#0057D8"}],
 ]}],
]);
const atlassianGroupedButtons=new Map([
 ["Button (split)",80,33,[[0,0,80,33,"Split","#F1F2F4","none","#596780",12,true,false,true,null,true,12,{"radius":4.95,"wrap":true}],[60,13.5,12,6,"","#596780","none","#596780",20,false,false,false,"triangle",false,2,{}],[45,0,12,33,"","none","#ffffff","#596780",20,false,false,false,"line",false,2,{"strokeWidth":2,"verticalLine":true}]]],
 ["Button (grouped)",320,33,[[0,0,320,33,"","#F1F2F4","#ffffff","#596780",12,false,false,false,"rrect",false,2,{"strokeWidth":2,"radius":10}],[80,0,80,33,"Button 2","none","#ffffff","#596780",12,false,false,false,null,true,2,{"strokeWidth":2,"wrap":true}],[160,0,80,33,"Button 3","none","#ffffff","#596780",12,false,false,false,null,true,2,{"strokeWidth":2,"wrap":true}],[240,0,80,33,"Button 4","none","#ffffff","#596780",12,false,false,false,"rightButton",true,2,{"strokeWidth":2,"radius":10,"wrap":true}],[0,0,80,33,"Button 1","none","#ffffff","#596780",12,false,false,false,"leftButton",true,2,{"strokeWidth":2,"radius":10,"wrap":true}]]],
 ["Button (grouped)",556,33,[[0,0,50,33,"Edit","#0065FF","none","#ffffff",12,false,false,true,null,true,2,{"radius":4.95,"wrap":true}],[55,0,80,33,"Comment","#F1F2F4","none","#596780",12,false,false,true,null,true,2,{"radius":4.95,"wrap":true}],[140,0,70,33,"Assign","#F1F2F4","none","#596780",12,false,false,true,null,true,2,{"radius":4.95,"wrap":true}],[215,0,240,33,"","#F1F2F4","#ffffff","#596780",12,false,false,false,"rrect",false,2,{"strokeWidth":2,"radius":10}],[275,0,90,33,"In Progress","none","#ffffff","#596780",12,false,false,false,"rrect",true,2,{"strokeWidth":2,"radius":0,"wrap":true}],[365,0,90,33,"Workflow","none","#ffffff","#596780",12,true,false,false,"rightButton",true,12,{"strokeWidth":2,"radius":10,"wrap":true}],[435,13.5,12,6,"","#596780","none","#596780",12,false,false,false,"triangle",false,2,{}],[215,0,60,33,"Later","none","#ffffff","#596780",12,false,false,false,"leftButton",true,2,{"strokeWidth":2,"radius":10,"wrap":true}],[500,0,56,33,"","#F1F2F4","none","#596780",12,false,false,true,null,false,2,{"radius":4.95}],[515,13,6,6,"","#596780","none","#596780",12,false,false,false,"ellipse",false,2,{}],[525,13,6,6,"","#596780","none","#596780",12,false,false,false,"ellipse",false,2,{}],[535,13,6,6,"","#596780","none","#596780",12,false,false,false,"ellipse",false,2,{}]]],
 ["Button (grouped, responsive)",551,104,[[0,0,230,33,"","#F1F2F4","#ffffff","#596780",12,false,false,false,"rrect",false,2,{"strokeWidth":2,"radius":10}],[0,0,60,33,"Assign","none","#ffffff","#596780",12,false,false,false,"leftButton",true,2,{"strokeWidth":2,"radius":10,"wrap":true}],[60,0,90,33,"Assign to me","none","#ffffff","#596780",12,false,false,false,null,true,2,{"strokeWidth":2,"wrap":true}],[150,0,80,33,"Comment","none","#ffffff","#596780",12,false,false,false,"rightButton",true,2,{"strokeWidth":2,"radius":10,"wrap":true}],[250,0,116,33,"","#F1F2F4","#ffffff","#596780",12,false,false,false,"rrect",false,2,{"strokeWidth":2,"radius":10}],[250,0,60,33,"Assign","none","#ffffff","#596780",12,false,false,false,"leftButton",true,2,{"strokeWidth":2,"radius":10,"wrap":true}],[310,0,56,33,"","none","#ffffff","#596780",12,false,false,false,"rightButton",false,2,{"strokeWidth":2,"radius":10}],[325,13,6,6,"","#596780","none","#596780",12,false,false,false,"ellipse",false,2,{}],[335,13,6,6,"","#596780","none","#596780",12,false,false,false,"ellipse",false,2,{}],[345,13,6,6,"","#596780","none","#596780",12,false,false,false,"ellipse",false,2,{}],[386,0,116,33,"","#F1F2F4","#ffffff","#596780",12,false,false,false,"rrect",false,2,{"strokeWidth":2,"radius":10}],[386,0,60,33,"Assign","none","#ffffff","#596780",12,false,false,false,"leftButton",true,2,{"strokeWidth":2,"radius":10,"wrap":true}],[446,0,56,33,"","#42526E","#ffffff","#596780",12,false,false,false,"rightButton",false,2,{"strokeWidth":2,"radius":10}],[461,13,6,6,"","#ffffff","none","#596780",12,false,false,false,"ellipse",false,2,{}],[471,13,6,6,"","#ffffff","none","#596780",12,false,false,false,"ellipse",false,2,{}],[481,13,6,6,"","#ffffff","none","#596780",12,false,false,false,"ellipse",false,2,{}],[446,38,105,66,"Edit issue\n\nComment","#42526E","#ffffff","#ffffff",12,false,false,false,"rrect",true,2,{"strokeWidth":2,"radius":10,"wrap":true}]]],
].map(([name,width,height,parts])=>[name==='Button (grouped)'?'Atlassian: '+name+' ('+width+' px)':'Atlassian: '+name,{name,width,height,parts}]));
// Dropdown composites from the pinned Atlassian sidebar.
const atlassianDropdownButtons=new Map([
 ["Button (dropdown)",100,53,[[0,0,100,20,"Status","none","none","#596780",11,true,false,true,null,true,12,{"radius":3}],[0,20,100,33,"Workflow","#F1F2F4","none","#596780",12,true,false,true,null,true,12,{"radius":4.95}],[80,33.5,12,6,"","#596780","none","#596780",12,false,false,false,"triangle",false,2,{}]]],
 ["Button (dropdown, open)",110,200,[[0,0,100,20,"Status","none","none","#596780",11,true,false,true,null,true,12,{"radius":3}],[0,20,100,33,"Workflow","#253858","none","#ffffff",12,true,false,true,null,true,12,{"radius":4.95}],[80,33.5,12,6,"","#ffffff","none","#596780",20,false,false,false,"triangle",false,2,{}],[0,56,110,144,"","#ffffff","#DFE1E5","#596780",20,false,false,true,null,false,2,{"radius":4.4,"shadow":true}],[0,62,110,33,"Closed","#F4F5F7","none","#253858",12,true,false,false,null,true,12,{}],[0,95,110,33,"Reviewed","none","none","#253858",12,true,false,false,null,true,12,{}],[0,128,110,33,"Abandoned","none","none","#253858",12,true,false,false,null,true,12,{}],[0,161,110,33,"Workflow","none","none","#253858",12,true,false,false,null,true,12,{}]]],
 ["Button (avatar)",160,167,[[0,0,120,20,"Choose a designer","none","none","#596780",11,true,false,true,null,true,12,{"radius":3}],[0,20,150,33,"","#253858","none","#596780",12,false,false,true,null,false,2,{"radius":4.95}],[130,33.5,12,6,"","#ffffff","none","#596780",12,false,false,false,"triangle",false,2,{}],[10,24.5,24,24,"Paige Turner","#ffffff","#253858","#ffffff",12,true,false,false,"user",true,12,{"iosIcon":"User","labelOutside":true}],[0,56,160,111,"","#ffffff","#DFE1E5","#596780",12,false,false,true,null,false,2,{"radius":4.44,"shadow":true}],[0,62,160,33,"","#F4F5F7","none","#253858",12,true,false,false,null,false,12,{}],[10,66.5,24,24,"Paige Turner","#ffffff","#253858","#253858",12,true,false,false,"user",true,12,{"iosIcon":"User","labelOutside":true}],[0,95,160,33,"","none","none","#253858",12,true,false,false,null,false,12,{}],[10,99.5,24,24,"Sam Samuels","#ffffff","#253858","#253858",12,true,false,false,"user",true,12,{"iosIcon":"User","labelOutside":true}],[0,128,160,33,"","none","none","#253858",12,true,false,false,null,false,12,{}],[10,132.5,24,24,"Casey Chambers","#ffffff","#253858","#253858",12,true,false,false,"user",true,12,{"iosIcon":"User","labelOutside":true}]]],
].map(([name,width,height,parts])=>[name==='Button (dropdown)'?'Atlassian: Button (dropdown, labeled)':'Atlassian: '+name,{name,width,height,parts}]));
// Flag message composites from the pinned Atlassian sidebar.
const atlassianFlags=new Map([
 ["Flag message",333,90,[[0,0,333,90,"","#ffffff","#DFE1E5","#000000",20,false,false,true,null,false,2,{"radius":3.6,"shadow":true}],[25,25,14,14,"START-85 has been created","#36B37E","none","#000000",14,true,false,false,"atlassian-checkbox",true,22,{"labelOutside":true}],[60,50,260,20,"View issue  •  Add to next sprint","none","none","#0049B0",14,true,false,false,null,true,2,{}],[294,25,14,14,"","none","#B3B3B3","#000000",20,false,false,false,"x",false,2,{"strokeWidth":2}]]],
 ["Multiple flag message",333,150,[[0,0,333,150,"","#ffffff","#DFE1E5","#000000",20,false,false,true,null,false,2,{"radius":6,"shadow":true}],[25,25,14,14,"Nifty concise title","#FF5630","none","#000000",14,true,false,false,"atlassian-alert",true,22,{"labelOutside":true}],[60,50,230,60,"It's best if the title is in sentence case and this description text is super informative and awesome.","none","none","#000000",14,true,false,false,null,true,2,{"wrap":true}],[294,25,14,14,"","none","#B3B3B3","#000000",20,false,false,false,"x",false,2,{"strokeWidth":2}],[60,112,230,20,"Link to more info  •  Link to action","none","none","#0049B0",14,true,false,false,null,true,2,{}]]],
 ["Flag message",333,120,[[0,0,333,120,"","#ffffff","#DFE1E5","#000000",20,false,false,true,null,false,2,{"radius":4.8,"shadow":true}],[25,25,14,14,"You are now connected","#36B37E","none","#000000",14,true,false,false,"atlassian-checkbox",true,22,{"labelOutside":true}],[60,50,230,60,"You have been added to the group \"Find the Haiku on this site.\"","none","none","#000000",14,true,false,false,null,true,2,{"wrap":true}],[294,25,14,14,"","none","#B3B3B3","#000000",20,false,false,false,"x",false,2,{"strokeWidth":2}]]],
].map(([name,width,height,parts])=>['Atlassian: '+name+(name==='Flag message'?' ('+(height===90?'Issue created':'Connected')+')':''),{name,width,height,parts}]));
// Inline dialog composites from the pinned Atlassian sidebar.
const atlassianInlineDialogs=new Map([
 ["Inline dialog",292,228,[[0,0,292,190,"","#ffffff","#DFE1E5","#000000",20,false,false,true,null,false,2,{"radius":7.6,"shadow":true}],[25,21,240,20,"Use the HipChat app","none","none","#000000",14,true,true,false,null,true,2,{}],[25,50,240,60,"Would you rather open links in the HipChat application instead of your browser?","none","none","#000000",14,true,false,false,null,true,2,{"wrap":true}],[30,120,12,12,"Open in the HipChat app?","#f0f2f5","#d8dce3","#000000",12,true,false,false,"checkbox2",true,12,{"labelOutside":true,"checked":true,"checkedFill":"#0057D8","atlassianCheckbox":true}],[25,152,240,20,"Don't have the app? Get it!","none","none","#000000",14,true,false,false,null,true,2,{"wrap":true,"accent":["Get it!","#0057d8"]}],[242,195,50,33,"","#42526E","none","#000000",20,false,false,true,null,false,2,{"radius":3.96}],[257,201.5,20,20,"","#ffffff","none","#000000",20,false,false,false,"settings",false,2,{}]]],
 ["Inline dialog",340,450,[[0,0,40,20,"20","#DEE1E6","none","#000000",12,false,false,true,null,true,2,{"radius":10}],[40,0,200,20,"Start watching this issue","none","none","#000000",12,true,false,true,null,true,12,{"radius":10}],[0,30,340,420,"","#ffffff","#DFE1E5","#000000",14,true,false,true,null,false,2,{"radius":3.4,"shadow":true}],[25,55,240,20,"Add watchers","none","none","#000000",11,true,false,false,null,true,2,{}],[25,80,290,35,"","none","#4C9AFF","#000000",12,false,false,true,null,false,2,{"radius":3.15,"strokeWidth":2}],[285,90,15,15,"","none","#243759","#000000",12,false,false,false,"looking_glass",false,2,{"strokeWidth":2,"iosIcon":"Looking Glass"}],[25,130,24,24,"Paige Turner","#ffffff","#253858","#253858",12,true,false,false,"user",true,12,{"labelOutside":true,"iosIcon":"User"}],[25,162,24,24,"Sam Samuels","#ffffff","#253858","#253858",12,true,false,false,"user",true,12,{"labelOutside":true,"iosIcon":"User"}],[25,194,24,24,"Leana Stevens","#ffffff","#253858","#253858",12,true,false,false,"user",true,12,{"labelOutside":true,"iosIcon":"User"}],[25,226,24,24,"Casey Chambers","#ffffff","#253858","#253858",12,true,false,false,"user",true,12,{"labelOutside":true,"iosIcon":"User"}],[25,258,24,24,"Lisa Simpson","#ffffff","#253858","#253858",12,true,false,false,"user",true,12,{"labelOutside":true,"iosIcon":"User"}],[25,290,24,24,"Tammy McDonald","#ffffff","#253858","#253858",12,true,false,false,"user",true,12,{"labelOutside":true,"iosIcon":"User"}],[25,322,24,24,"Amy Turner","#ffffff","#253858","#253858",12,true,false,false,"user",true,12,{"labelOutside":true,"iosIcon":"User"}],[25,354,24,24,"Cristopher Bunnings","#ffffff","#253858","#253858",12,true,false,false,"user",true,12,{"labelOutside":true,"iosIcon":"User"}],[25,386,24,24,"Tyler Smith","#ffffff","#253858","#253858",12,true,false,false,"user",true,12,{"labelOutside":true,"iosIcon":"User"}],[25,418,24,24,"Cindy Hobbs","#ffffff","#253858","#253858",12,true,false,false,"user",true,12,{"labelOutside":true,"iosIcon":"User"}]]],
].map(([name,width,height,parts])=>['Atlassian: '+name+' ('+(width===292?'HipChat':'Watchers')+')',{name,width,height,parts}]));
// Draw.io v31.4.2 Sidebar-Atlassian.js Inline edit templates.
const atlassianInlineEdits=new Map([
 ["Atlassian: Inline Edit (Expanded)",{name:"Inline edit",width:130,height:222,parts:[
  [0,0,130,20,"Priority","none","none","#596780",11,true,false,false,null,true,2,{}],
  [0,25,130,35,"High","#253858","none","#ffffff",20,true,false,true,null,true,30,{"strokeWidth":2,"radius":3.15}],
  [10,35.5,10,14,"","#FF0000","none","#000000",20,false,false,false,"inline-edit-path",false,2,{"path":"M4.1 14 L4.1 4.02 L1.3 7.37 L0 5.92 L5 0 L10 5.92 L8.7 7.37 L5.9 4.02 L5.9 14Z"}],
  [106,39.5,10,7,"","#FFFFFF","none","#000000",14,true,false,false,"inline-edit-path",false,2,{"strokeWidth":2,"path":"M10 0 L10 2.45 L5 7 L0 2.45 L0 0 L5 4.55Z"}],
  [0,70,130,152,"","#ffffff","#DFE1E5","#000000",20,false,false,true,null,false,2,{"strokeWidth":1,"shadow":true,"radius":3.9}],
  [0,76,130,33,"Major","#F4F5F7","none","#253858",12,true,false,false,null,true,30,{}],
  [10,85.5,10,7,"","#ff0000","none","#000000",14,true,false,false,"inline-edit-path",false,2,{"strokeWidth":2,"path":"M0 7 L0 4.55 L5 0 L10 4.55 L10 7 L5 2.45Z"}],
  [10,92.5,10,7,"","#ff0000","none","#000000",14,true,false,false,"inline-edit-path",false,2,{"strokeWidth":2,"path":"M0 7 L0 4.55 L5 0 L10 4.55 L10 7 L5 2.45Z"}],
  [0,109,130,33,"Medium","none","none","#253858",12,true,false,false,null,true,30,{}],
  [10,120.5,10,10,"","none","#FFAB00","#000000",20,false,false,false,"line",false,2,{"strokeWidth":2}],
  [0,142,130,33,"Low","none","none","#253858",12,true,false,false,null,true,30,{}],
  [10,151.5,10,14,"","#2DB07C","none","#000000",20,false,false,false,"inline-edit-path",false,2,{"path":"M5.9 0 L5.9 9.98 L8.7 6.63 L10 8.08 L5 14 L0 8.08 L1.3000000000000007 6.63 L4.1 9.98 L4.1 0Z"}],
  [0,175,130,33,"Minor","none","none","#253858",12,true,false,false,null,true,30,{}],
  [10,184.5,10,7,"","#2DB07C","none","#000000",14,true,false,false,"inline-edit-path",false,2,{"strokeWidth":2,"path":"M10 0 L10 2.45 L5 7 L0 2.45 L0 0 L5 4.55Z"}],
  [10,191.5,10,7,"","#2DB07C","none","#000000",14,true,false,false,"inline-edit-path",false,2,{"strokeWidth":2,"path":"M10 0 L10 2.45 L5 7 L0 2.45 L0 0 L5 4.55Z"}],
 ]}],
 ["Atlassian: Inline Edit (Focused)",{name:"Inline edit",width:230,height:60,parts:[
  [0,0,170,20,"Priority","none","none","#596780",11,true,false,false,null,true,2,{}],
  [0,25,170,35,"Low","#ffffff","#4C9AFF","#000000",20,true,false,true,null,true,30,{"strokeWidth":2,"radius":3.15}],
  [10,35.5,10,14,"","#2DB07C","none","#000000",20,false,false,false,"inline-edit-path",false,2,{"path":"M5.9 0 L5.9 9.98 L8.7 6.63 L10 8.08 L5 14 L0 8.08 L1.3000000000000007 6.63 L4.1 9.98 L4.1 0Z"}],
  [146,39.5,10,7,"","#42526E","none","#000000",14,true,false,false,"inline-edit-path",false,2,{"strokeWidth":2,"path":"M10 0 L10 2.45 L5 7 L0 2.45 L0 0 L5 4.55Z"}],
  [190,38,10,8,"","none","#42526E","#000000",20,false,false,false,"inline-edit-path",false,2,{"strokeWidth":2,"path":"M0 5.333333333333333L2.5 8L10 0"}],
  [220,37,10,10,"","none","#42526E","#000000",20,false,false,false,"inline-edit-path",false,2,{"strokeWidth":2,"path":"M0 0L10 10M10 0L0 10"}],
 ]}],
]);
// Draw.io v31.4.2 Sidebar-Atlassian.js Inline message template.
const atlassianInlineMessage='Atlassian: Inline message';
const atlassianInlineMessageTemplate={name:'Inline message',width:460,height:180,parts:[
 [0,30,150,20,'Access level applications','none','none','#596780',11,true,true,false,null,true,2],
 [10,60,12,12,'JIRA','#0057D8','none','#000000',12,true,false,false,'checkbox2',true,10,{labelOutside:true,atlassianCheckbox:true,checked:true,checkedFill:'#0057D8',uncheckedStroke:'#d8dce3'}],
 [10,85,12,12,'Confluence','#0057D8','none','#000000',12,true,false,false,'checkbox2',true,10,{labelOutside:true,atlassianCheckbox:true,checked:true,checkedFill:'#0057D8',uncheckedStroke:'#d8dce3'}],
 [10,110,12,12,'Bamboo','#0057D8','none','#000000',12,true,false,false,'checkbox2',true,10,{labelOutside:true,atlassianCheckbox:true,checked:true,checkedFill:'#0057D8',uncheckedStroke:'#d8dce3'}],
 [0,135,150,20,'Bitbucket accounts','none','none','#596780',11,true,true,false,null,true,2],
 [0,160,220,20,'New users will be sent a request to join.','none','none','#000000',12,true,false,false,null,true,2],
 [230,160,20,20,'','#FF8B00','none','#172B4C',20,true,false,false,'atlassian-alert',false,5],
 [220,0,240,152,'Multiple accounts\n\nWe will automatically invite any new users to Bitbucket, depending on your account settings.\n\nUpdate your setting or read more','#ffffff','#DFE1E5','#000000',12,true,false,true,null,true,20,{radius:4.56,strokeWidth:1,shadow:true,wrap:true,captionStyles:[['Multiple accounts',{'font-weight':'700'}],['Update your setting',{fill:'#0057d8'}],['read more',{fill:'#0057d8'}]]}],
]};
// Draw.io v31.4.2 Sidebar-Atlassian.js Modal dialog templates.
const atlassianModalDialogs=new Map([
 ["Atlassian: Modal dialog",{name:"Modal dialog",width:330,height:210,parts:[
  [0,0,330,210,"Your dashboard\n\nYour dashboard is the first thing you see when you log in. The JIRA Software dashboard is like your car's dashboard. But instead of showing your speed and fuel level, it shows important information about your work - like your projects, your activities and your issues.","#ffffff","#DFE1E5","#000000",12,true,false,true,null,true,20,{"font":"Arial","strokeWidth":1,"captionStyles":[["Your dashboard",{"font-weight":"700","font-size":14}]],"wrap":true,"vertical":"top","top":20,"shadow":true,"radius":2.1}],
  [200,150,50,33,"Add","#0057D8","none","#ffffff",12,false,false,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":4.95}],
  [260,150,50,33,"Cancel","none","none","#596780",12,false,false,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":4.95}],
 ]}],
 ["Atlassian: Modal dialog (detailed)",{name:"Modal dialog (detailed)",width:330,height:210,parts:[
  [0,0,330,210,"Your dashboard\n\nYour dashboard is the first thing you see when you log in. The JIRA Software dashboard is like your car's dashboard. But instead of showing your speed and fuel level, it shows important information about your work - like your projects, your activities and your issues.","#ffffff","#DFE1E5","#000000",12,true,false,true,null,true,20,{"font":"Arial","strokeWidth":1,"captionStyles":[["Your dashboard",{"font-weight":"700","font-size":14}]],"wrap":true,"vertical":"top","top":20,"shadow":true,"radius":2.1}],
  [200,150,50,33,"Add","#0057D8","none","#ffffff",12,false,false,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":4.95}],
  [260,150,50,33,"Cancel","none","none","#596780",12,false,false,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":4.95}],
  [160,24,50,20,"Link","none","none","#0057D8",12,false,false,true,null,true,2,{"font":"Arial","strokeWidth":1,"radius":3}],
  [210,16,100,33,"","#F7F8F9","#E0E2E7","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1,"radius":2.31}],
  [286,26.5,12,12,"","none","#243759","#000000",12,false,false,false,"mxgraph.ios7.icons.looking_glass",false,2,{"font":"Arial","strokeWidth":2,"iosIcon":"Looking Glass"}],
  [20,160,50,20,"Hint text","none","none","#596780",11,false,false,true,null,true,2,{"font":"Arial","strokeWidth":1,"radius":3}],
 ]}],
 ["Atlassian: Modal dialog (small)",{name:"Modal dialog (small)",width:410,height:410,parts:[
  [0,0,410,410,"Add a branch permission","#ffffff","#DFE1E5","#000000",20,true,true,true,null,true,20,{"font":"Arial","strokeWidth":1,"wrap":true,"vertical":"top","top":20,"shadow":true,"radius":4.1}],
  [20,60,100,20,"Branch name","none","none","#596780",11,true,true,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":3}],
  [20,80,370,33,"eg. Orange","#F7F8F9","#E0E2E7","#596780",20,true,false,true,null,true,10,{"font":"Arial","strokeWidth":1,"radius":2.31}],
  [20,113,100,20,"Select the branch you want to restrict access to","none","none","#596780",11,true,false,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":3}],
  [20,150,100,20,"Write access","none","none","#596780",11,true,true,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":3}],
  [20,170,370,33,"Type '@' and then their name","#F7F8F9","#E0E2E7","#596780",20,true,false,true,null,true,10,{"font":"Arial","strokeWidth":1,"radius":2.31}],
  [20,203,100,20,"Select users who can write to this branch without approvals","none","none","#596780",11,true,false,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":3}],
  [20,240,100,20,"Other requests","none","none","#596780",11,true,true,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":3}],
  [20,270,12,12,"Rewriting history","#F0F2F5","none","#000000",12,true,false,false,"checkbox2",true,10,{"font":"Arial","strokeWidth":1,"labelOutside":true,"atlassianCheckbox":true,"checked":true,"checkedFill":"#0057D8","uncheckedStroke":"#D8DCE3"}],
  [20,306,12,12,"Branch deletion","#F0F2F5","#D8DCE3","#000000",12,true,false,true,"checkbox2",true,10,{"font":"Arial","strokeWidth":1,"radius":1.7999999999999998,"labelOutside":true,"atlassianCheckbox":true,"checked":false,"checkedFill":"#0057D8","uncheckedStroke":"#D8DCE3"}],
  [270,350,60,33,"Merge","#0057D8","none","#ffffff",12,false,false,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":4.95}],
  [340,350,50,33,"Cancel","none","none","#596780",12,false,false,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":4.95}],
 ]}],
 ["Atlassian: Modal dialog (medium)",{name:"Modal dialog (medium)",width:616,height:420,parts:[
  [0,0,616,420,"","#ffffff","#DFE1E5","#000000",20,true,true,true,null,false,20,{"font":"Arial","strokeWidth":1,"wrap":true,"vertical":"top","top":20,"shadow":true,"radius":4.2}],
  [20,20,110,360,"Settings\n\nGeneral\n\nAppearance\n\nNotifications","none","none","#000000",12,true,true,false,null,true,2,{"font":"Arial","strokeWidth":2,"captionStyles":[["Settings",{"font-size":17}],["Appearance",{"fill":"#0057d8"}],["Notifications",{"fill":"#0057d8"}]],"wrap":true,"vertical":"top","top":0}],
  [130,60,10,330,"","none","#E0E1E6","#000000",20,false,false,false,"line",false,2,{"font":"Arial","strokeWidth":1,"verticalLine":true}],
  [170,60,300,20,"General","none","none","#000000",12,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [170,90,12,12,"Show joined/left room messages","#F0F2F5","#D8DCE3","#000000",12,true,false,true,"checkbox2",true,10,{"font":"Arial","strokeWidth":1,"radius":1.7999999999999998,"labelOutside":true,"atlassianCheckbox":true,"checked":false,"checkedFill":"#0057D8","uncheckedStroke":"#D8DCE3"}],
  [170,120,12,12,"Display time in 24-hour format","#F0F2F5","none","#000000",12,true,false,false,"checkbox2",true,10,{"font":"Arial","strokeWidth":1,"labelOutside":true,"atlassianCheckbox":true,"checked":true,"checkedFill":"#0057D8","uncheckedStroke":"#D8DCE3"}],
  [170,150,12,12,"Hide inline previews by default","#F0F2F5","none","#000000",12,true,false,false,"checkbox2",true,10,{"font":"Arial","strokeWidth":1,"labelOutside":true,"atlassianCheckbox":true,"checked":true,"checkedFill":"#0057D8","uncheckedStroke":"#D8DCE3"}],
  [170,180,12,12,"Hide gifs by default","#F0F2F5","none","#000000",12,true,false,false,"checkbox2",true,10,{"font":"Arial","strokeWidth":1,"labelOutside":true,"atlassianCheckbox":true,"checked":true,"checkedFill":"#0057D8","uncheckedStroke":"#D8DCE3"}],
  [170,210,12,12,"Turned text emoticons into images","#F0F2F5","#D8DCE3","#000000",12,true,false,true,"checkbox2",true,10,{"font":"Arial","strokeWidth":1,"radius":1.7999999999999998,"labelOutside":true,"atlassianCheckbox":true,"checked":false,"checkedFill":"#0057D8","uncheckedStroke":"#D8DCE3"}],
  [170,240,12,12,"Idle","#F0F2F5","#D8DCE3","#000000",12,true,false,true,"checkbox2",true,10,{"font":"Arial","strokeWidth":1,"radius":1.7999999999999998,"labelOutside":true,"atlassianCheckbox":true,"checked":false,"checkedFill":"#0057D8","uncheckedStroke":"#D8DCE3"}],
  [220,230,55,33,"15","#F7F8F9","#E0E2E7","#596780",20,true,false,true,null,true,5,{"font":"Arial","strokeWidth":1,"radius":2.31}],
  [280,236,100,20,"minutes","none","none","#000000",12,true,false,false,null,true,2,{"font":"Helvetica","strokeWidth":1}],
  [170,300,12,12,"Enable spell check","#F0F2F5","#D8DCE3","#000000",12,true,false,true,"checkbox2",true,10,{"font":"Arial","strokeWidth":1,"radius":1.7999999999999998,"labelOutside":true,"atlassianCheckbox":true,"checked":false,"checkedFill":"#0057D8","uncheckedStroke":"#D8DCE3"}],
  [170,330,12,12,"Correct spelling automatically","#F0F2F5","#D8DCE3","#000000",12,true,false,true,"checkbox2",true,10,{"font":"Arial","strokeWidth":1,"radius":1.7999999999999998,"labelOutside":true,"atlassianCheckbox":true,"checked":false,"checkedFill":"#0057D8","uncheckedStroke":"#D8DCE3"}],
  [170,270,12,12,"Log additional chat data","#F0F2F5","#D8DCE3","#000000",12,true,false,true,"checkbox2",true,10,{"font":"Arial","strokeWidth":1,"radius":1.7999999999999998,"labelOutside":true,"atlassianCheckbox":true,"checked":false,"checkedFill":"#0057D8","uncheckedStroke":"#D8DCE3"}],
 ]}],
 ["Atlassian: Modal dialog (error)",{name:"Modal dialog (error)",width:470,height:190,parts:[
  [0,0,470,190,"You are about to delete the job 'Newtown'. If you proceed with this action Bamboo will permanently delete all configuration settings, logs and results for this job.","#ffffff","#DFE1E5","#000000",12,true,false,true,null,true,20,{"font":"Arial","strokeWidth":1,"wrap":true,"vertical":"top","top":50,"shadow":true,"radius":1.9000000000000001}],
  [330,130,60,33,"Delete","#DE350A","none","#ffffff",12,false,false,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":4.95}],
  [400,130,50,33,"Cancel","none","none","#596780",12,false,false,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":4.95}],
  [20,20,20,20,"!","#DE350A","none","#ffffff",12,false,false,true,"rhombus",true,2,{"font":"Arial","strokeWidth":1,"radius":0.6}],
  [50,13,290,33,"Delete repository","none","none","#000000",18,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
 ]}],
 ["Atlassian: Modal dialog (warning)",{name:"Modal dialog (warning)",width:470,height:220,parts:[
  [0,0,470,220,"Moving a job between stages may break artifact dependencies. Select a stage and any resulting conflicts will be displayed here.","#ffffff","#DFE1E5","#000000",12,true,false,true,null,true,20,{"font":"Arial","strokeWidth":1,"wrap":true,"vertical":"top","top":50,"shadow":true,"radius":2.2}],
  [330,160,60,33,"Move","#FFAB00","none","#ffffff",12,false,false,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":4.95}],
  [400,160,50,33,"Cancel","none","none","#596780",12,false,false,true,null,true,2,{"font":"Arial","strokeWidth":2,"radius":4.95}],
  [20,20,20,20,"Move job","#FFAB00","none","#172B4C",18,true,true,false,"atlassian-alert",true,5,{"font":"Arial","strokeWidth":1,"labelOutside":true}],
  [20,85,290,33,"Select stage","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [20,112,200,33,"Progress and research","#ECEDF1","none","#000000",12,true,false,true,null,true,10,{"font":"Arial","strokeWidth":2,"radius":2.9699999999999998}],
  [196,125.5,10,7,"","#0A1E43","none","#000000",14,true,false,false,"inline-edit-path",false,2,{"font":"Arial","strokeWidth":2,"wrap":true,"path":"M10 0L10 2.45L5 7L0 2.45L0 0L5 4.55Z"}],
 ]}],
]);
// Draw.io v31.4.2 Sidebar-Atlassian.js Error message template.
const atlassianErrorMessage='Atlassian: Error message';
const atlassianErrorMessageTemplate={name:'Error message',width:340,height:150,parts:[
 [0,0,150,20,'Issue','none','none','#596780',11,true,false,false,null,true,2,{wrap:true,font:'Arial'}],
 [0,25,340,33,'IR-83','#ffffff','#4C9AFF','#000000',12,true,false,true,null,true,5,{strokeWidth:2,radius:2.97,font:'Arial'}],
 [312,34.5,14,14,'','#97A0AF','none',null,12,false,false,false,'atlassian-close',false,2],
 [0,60,340,90,'The server did not respond','#ffffff','#DFE1E5','#596780',12,false,false,true,null,true,2,{shadow:true,strokeWidth:1,radius:.9,vertical:'top',top:5,font:'Arial'}],
 [150,100,50,33,'Retry','#F1F2F4','none','#000000',12,false,false,true,null,true,2,{radius:2.97,font:'Arial'}],
]};
// Draw.io v31.4.2 Sidebar-Atlassian.js Progress tracker template.
const atlassianProgressTracker='Atlassian: Progress tracker';
const atlassianProgressTrackerTemplate={name:'Progress tracker',width:470,height:30,parts:[
 [20,0,300,10,'','#0065FF','none',null,12,false,false,true,null,false,2,{radius:5}],
 [0,10,60,20,'Welcome','none','none','#596780',11,true,false,false,null,true,2,{wrap:true,font:'Arial'}],
 [120,10,90,20,'Create a space','none','none','#000000',11,true,false,false,null,true,2,{wrap:true,font:'Arial'}],
 [280,10,70,20,'Upload photo','none','none','#0065FF',11,true,false,false,null,true,2,{wrap:true,font:'Arial'}],
 [400,10,70,20,'Your details','none','none','#596780',11,true,false,false,null,true,2,{wrap:true,font:'Arial'}],
 [425,0,10,10,'','#A5ADBA','none',null,12,false,false,false,'ellipse',false,2],
]};
// Draw.io v31.4.2 Sidebar-Atlassian.js Radio button group.
const atlassianRadioGroup='Atlassian: Radio button group';
const atlassianRadioGroupTemplate={name:'Radio button group',width:150,height:173,parts:[
 [0,0,150,20,'Permissions','none','none','#596780',11,true,true,false,null,true,2,{font:'Arial'}],
 [10,30,12,12,'Read only','#F0F2F5','#D8DCE3','#000000',12,true,false,false,'radioButton2',true,10,{font:'Arial',labelOutside:true,atlassianRadio:true}],
 [10,55,12,12,'Write','#F0F2F5','#D8DCE3','#000000',12,true,false,false,'radioButton2',true,10,{font:'Arial',labelOutside:true,atlassianRadio:true,checked:true}],
 [10,80,12,12,'Restricted','#F0F2F5','#D8DCE3','#000000',12,true,false,false,'radioButton2',true,10,{font:'Arial',labelOutside:true,atlassianRadio:true}],
 [0,115,60,33,'Add','#0057D8','none','#ffffff',14,false,false,true,null,true,2,{font:'Arial',radius:4.95}],
 [70,115,60,33,'Cancel','none','none','#596780',14,false,false,false,null,true,2,{font:'Arial'}],
]};
// Draw.io v31.4.2 Sidebar-Atlassian.js Table templates and referenced stencil paths.
const atlassianTableGlyphs={"lock":{"w":38.25,"h":52.49,"paths":["M30 23.25L30 15C30 10.07 25.71 4.5 19.15 4.5C12.54 4.5 8.25 10.04 8.25 15.28L8.25 23.25ZM2.95 52.49C1.38 52.49 0 51.13 0 49.56L0 26.16C0 24.63 1.38 23.25 2.89 23.25L3.75 23.25L3.75 15.13C3.75 7.15 10.63 0 18.92 0C27.91 0 34.5 7.07 34.5 15.15L34.5 23.25L35.32 23.25C36.84 23.25 38.25 24.56 38.25 26.25L38.25 49.53C38.25 51.16 36.86 52.49 35.3 52.49Z"]},"nuclear":{"w":99.12,"h":88.37,"paths":["M99.12 44.18C99.12 37.38 88.58 32.36 74.55 29.65C75.69 26.33 76.64 23.11 77.29 20.11C79.47 10.09 78.42 3.26 74.34 0.88C73.33 0.3 72.16 0 70.88 0C65.31 0 57.54 5.67 49.56 15C41.58 5.66 33.81 0 28.24 0C26.96 0 25.79 0.3 24.78 0.89C18.94 4.29 19.91 16.03 24.61 29.66C10.55 32.35 0 37.38 0 44.18C0 50.98 10.54 56 24.57 58.71C23.42 62.03 22.48 65.25 21.83 68.25C19.66 78.28 20.7 85.11 24.78 87.48C25.79 88.07 26.96 88.37 28.24 88.37C33.82 88.37 41.59 82.7 49.56 73.37C57.54 82.7 65.31 88.37 70.88 88.37C72.17 88.37 73.33 88.07 74.34 87.48C78.42 85.11 79.47 78.28 77.29 68.25C76.64 65.25 75.7 62.03 74.55 58.71C88.58 56.01 99.12 50.98 99.12 44.18ZM70.88 2.58C71.71 2.58 72.45 2.77 73.06 3.12C76.05 4.86 76.68 10.85 74.79 19.56C74.13 22.58 73.18 25.82 72 29.19C67.87 28.5 63.49 28 59.02 27.7C56.47 23.81 53.86 20.24 51.25 17.03C58.77 8.17 66.06 2.58 70.88 2.58ZM61.76 51.29C60.4 53.67 58.99 55.97 57.56 58.19C54.99 58.32 52.32 58.4 49.56 58.4C46.8 58.4 44.13 58.33 41.56 58.19C40.12 55.97 38.72 53.67 37.36 51.29C35.98 48.88 34.71 46.52 33.54 44.21C34.73 41.84 36 39.46 37.36 37.08C38.72 34.7 40.13 32.4 41.56 30.18C44.13 30.05 46.8 29.98 49.56 29.98C52.32 29.98 54.99 30.05 57.56 30.18C59 32.4 60.4 34.7 61.76 37.08C63.12 39.45 64.38 41.83 65.57 44.19C64.38 46.55 63.12 48.92 61.76 51.29ZM66.97 47.06C68.54 50.36 69.94 53.62 71.13 56.78C67.91 57.3 64.43 57.71 60.73 57.98C61.82 56.23 62.9 54.43 63.97 52.58C65.03 50.75 66.02 48.9 66.97 47.06ZM55.8 60.84C53.75 63.86 51.65 66.69 49.56 69.28C47.47 66.69 45.38 63.85 43.32 60.84C45.4 60.93 47.48 60.98 49.56 60.98C51.64 60.98 53.72 60.93 55.8 60.84ZM38.38 57.99C34.68 57.71 31.2 57.31 27.98 56.79C29.17 53.63 30.57 50.38 32.14 47.07C33.1 48.93 34.1 50.77 35.14 52.59C36.2 54.43 37.28 56.24 38.38 57.99ZM32.13 41.33C30.51 37.94 29.11 34.68 27.94 31.59C31.17 31.07 34.66 30.66 38.38 30.38C37.28 32.13 36.2 33.93 35.14 35.79C34.08 37.63 33.09 39.49 32.13 41.33ZM43.32 27.53C45.37 24.51 47.46 21.68 49.55 19.08C51.64 21.67 53.74 24.51 55.79 27.53C53.72 27.44 51.63 27.39 49.55 27.39C47.48 27.39 45.4 27.44 43.32 27.53ZM63.98 35.79C62.92 33.93 61.84 32.13 60.74 30.38C64.44 30.66 67.91 31.07 71.14 31.58C69.95 34.74 68.55 38 66.98 41.3C66.02 39.47 65.03 37.62 63.98 35.79ZM26.06 3.12C26.67 2.76 27.41 2.58 28.24 2.58C33.06 2.58 40.35 8.17 47.87 17.03C45.27 20.24 42.65 23.81 40.1 27.7C35.61 28 31.22 28.5 27.07 29.2C22.22 15.41 22.08 5.44 26.06 3.12ZM2.56 44.18C2.56 39.54 11.19 34.69 25.45 32.02C26.92 35.99 28.69 40.09 30.68 44.16C28.64 48.3 26.87 52.39 25.4 56.33C11.17 53.67 2.56 48.82 2.56 44.18ZM28.24 85.79C27.4 85.79 26.69 85.61 26.06 85.25C23.07 83.51 22.44 77.52 24.33 68.81C24.99 65.79 25.94 62.54 27.12 59.18C31.25 59.88 35.63 60.37 40.1 60.67C42.65 64.56 45.26 68.13 47.87 71.34C40.35 80.2 33.06 85.79 28.24 85.79ZM74.79 68.81C76.68 77.52 76.05 83.51 73.06 85.25C72.44 85.6 71.71 85.79 70.88 85.79C66.06 85.79 58.77 80.2 51.26 71.34C53.87 68.13 56.48 64.55 59.03 60.67C63.5 60.37 67.88 59.87 72.01 59.18C73.18 62.54 74.14 65.79 74.79 68.81ZM73.71 56.33C72.25 52.4 70.48 48.32 68.45 44.18C70.49 40.04 72.25 35.96 73.72 32.03C87.96 34.7 96.57 39.55 96.57 44.18C96.56 48.82 87.95 53.67 73.71 56.33Z"],"dot":[49.559999999999995,44.18,5.44,5.44]},"callout":{"w":109.43,"h":63.15,"paths":["M20.53 46.15A49 25 0 1 1 31.53 50.15A30 30 0 0 1 9.03 63.15A30 30 0 0 0 20.53 46.15Z"]}};
const atlassianTables=new Map([
 ["Atlassian: Table (Repositories)",{name:"Table",width:430,height:230,parts:[
  [0,0,150,20,"Repository","none","none","#596780",11,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [300,0,100,20,"Collaborators","none","none","#596780",11,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [0,20,430,10,"","none","#DFE1E5","#000000",12,false,false,false,"line",false,2,{"font":"Arial","strokeWidth":2}],
  [0,40,32,32,"</>","#59ADDF","none","#ffffff",12,false,true,true,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"radius":1.6}],
  [37,46,240,20,"3rd_library","none","none","#000000",12,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [320,44,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [300,44,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [350,46,20,20,"+6","#F0F2F5","none","#596780",10,false,false,true,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"radius":1}],
  [400,49,10,14,"","#5E6C84","none","#000000",12,false,false,false,"atlassian-table-glyph",false,2,{"font":"Arial","strokeWidth":1,"glyph":"lock"}],
  [0,85,32,32,"","#EA4232","none","#ffffff",12,false,true,true,null,false,2,{"font":"Arial","strokeWidth":1,"wrap":true,"radius":1.6}],
  [6,92,20,18,"","#ffffff","none","#000000",12,false,false,false,"atlassian-table-glyph",false,2,{"font":"Arial","strokeWidth":1,"glyph":"nuclear"}],
  [37,91,240,20,"a11y-dashboard","none","none","#000000",12,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [340,89,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [320,89,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [300,89,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [400,94,10,14,"","#5E6C84","none","#000000",12,false,false,false,"atlassian-table-glyph",false,2,{"font":"Arial","strokeWidth":1,"glyph":"lock"}],
  [0,130,32,32,"JS","#F1DD3F","none","#000000",12,false,true,true,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"radius":1.6}],
  [37,136,240,20,"aac-sac","none","none","#000000",12,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [340,134,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [320,134,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [300,134,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [0,175,32,32,"</>","#59ADDF","none","#ffffff",12,false,true,true,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"radius":1.6}],
  [37,181,240,20,"3rd_library","none","none","#000000",12,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [320,179,24,24,"","#ffffff","#253858","#000000",20,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [300,179,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [350,181,20,20,"+6","#F0F2F5","none","#596780",10,false,false,true,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"radius":1}],
  [400,184,10,14,"","#5E6C84","none","#000000",20,false,false,false,"atlassian-table-glyph",false,2,{"font":"Arial","strokeWidth":1,"glyph":"lock"}],
  [0,220,430,10,"","none","#DFE1E5","#000000",12,false,false,false,"line",false,2,{"font":"Arial","strokeWidth":2}],
 ]}],
 ["Atlassian: Table (Pull requests)",{name:"Table",width:620,height:238,parts:[
  [0,0,150,20,"Pull requests","none","none","#596780",11,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [490,0,100,20,"Reviewers","none","none","#596780",11,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [590,0,30,20,"Builds","none","none","#596780",11,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [0,20,620,10,"","none","#DFE1E5","#000000",12,false,false,false,"line",false,2,{"font":"Arial","strokeWidth":2}],
  [0,44,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [37,41,360,30,"BSERV-7610: Only fire resizes events if element...\nMarcin Szczepanski - #8095, last updated 1 minutes ago in Repo ABC","none","none","#000000",12,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1,"captionStyles":[["Marcin Szczepanski - #8095, last updated 1 minutes ago in Repo ABC",{"font-weight":"400","fill":"#596780","font-size":"11"},51]],"wrap":true}],
  [330,44,16,10,"","#C1C7D0","none","#000000",12,false,false,false,"inline-edit-path",false,2,{"font":"Arial","strokeWidth":1,"path":"M0 4.1L11.98 4.1L8.629999999999999 1.3L10.08 0L16 5L10.08 10L8.629999999999999 8.7L11.98 5.9L0 5.9Z"}],
  [355,39,50,20,"staging","#F2F3F5","none","#596780",12,false,true,true,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"radius":1}],
  [535,44,24,24,"+6","#F0F2F5","none","#596780",10,false,false,false,"ellipse",true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [515,44,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [495,44,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [600,48,16,16,"•••","#0057D8","none","#ffffff",10,false,false,false,"ellipse",true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [0,89,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [37,86,360,30,"Feature/BSERVDEV-13108 import...\nLucy Bain - #8092, last updated 15 minutes ago in Bitbucket repository","none","none","#000000",12,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1,"captionStyles":[["Lucy Bain - #8092, last updated 15 minutes ago in Bitbucket repository",{"font-weight":"400","fill":"#596780","font-size":"11"},33]],"wrap":true}],
  [245,89,16,10,"","#C1C7D0","none","#000000",12,false,false,false,"inline-edit-path",false,2,{"font":"Arial","strokeWidth":1,"path":"M0 4.1L11.98 4.1L8.629999999999999 1.3L10.08 0L16 5L10.08 10L8.629999999999999 8.7L11.98 5.9L0 5.9Z"}],
  [270,84,145,20,"feature/BSERVDEV-12...","#F2F3F5","none","#596780",12,false,true,true,"rect",true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"radius":1}],
  [440,93,16,15,"9","#596780","none","#596780",10,true,false,false,"atlassian-table-glyph",true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"labelOutside":true,"glyph":"callout"}],
  [535,89,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [515,89,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [495,89,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [600,93,16,16,"•••","#0057D8","none","#ffffff",10,false,false,false,"ellipse",true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [0,134,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [37,131,360,30,"BSERVDEV-13151: Disable the 'latest' event filtering\nFelix Haenel - #8068, last updated 34 minutes ago in Repository","none","none","#000000",12,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1,"captionStyles":[["Felix Haenel - #8068, last updated 34 minutes ago in Repository",{"font-weight":"400","fill":"#596780","font-size":"11"},53]],"wrap":true}],
  [342,134,16,10,"","#C1C7D0","none","#000000",12,false,false,false,"inline-edit-path",false,2,{"font":"Arial","strokeWidth":1,"path":"M0 4.1L11.98 4.1L8.629999999999999 1.3L10.08 0L16 5L10.08 10L8.629999999999999 8.7L11.98 5.9L0 5.9Z"}],
  [365,129,50,20,"staging","#F2F3F5","none","#596780",12,false,true,true,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"radius":1}],
  [600,138,16,16,"•••","#0057D8","none","#ffffff",10,false,false,false,"ellipse",true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [0,179,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [37,176,360,30,"Feature/BSERVDEV-13193: commit lvl review...\nJohn Van Der Loo - #8093; last updated 29 Oct 2014 in Repository","none","none","#596780",12,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1,"captionStyles":[["John Van Der Loo - #8093; last updated 29 Oct 2014 in Repository",{"font-weight":"400","font-size":"11"},45]],"wrap":true}],
  [330,179,16,10,"","#C1C7D0","none","#000000",12,false,false,false,"inline-edit-path",false,2,{"font":"Arial","strokeWidth":1,"path":"M0 4.1L11.98 4.1L8.629999999999999 1.3L10.08 0L16 5L10.08 10L8.629999999999999 8.7L11.98 5.9L0 5.9Z"}],
  [355,174,50,20,"staging","#F2F3F5","none","#A5ADBA",12,false,true,true,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"radius":1}],
  [440,183,16,15,"2","#A5ADBA","none","#596780",10,true,false,false,"atlassian-table-glyph",true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"labelOutside":true,"glyph":"callout"}],
  [535,179,24,24,"+2","#F0F2F5","none","#596780",10,false,false,false,"ellipse",true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [515,179,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [495,179,24,24,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [512,177,9,9,"","#A5ADBA","#ffffff","#000000",12,false,false,false,"ellipse",false,2,{"font":"Arial","strokeWidth":1}],
  [600,183,16,16,"","#A5ADBA","none","#ffffff",10,false,false,false,"atlassian-checkbox",false,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [50,210,160,20,"This PR has been merged","#172B4D","none","#ffffff",12,false,false,true,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"radius":1}],
  [0,228,620,10,"","none","#DFE1E5","#000000",12,false,false,false,"line",false,2,{"font":"Arial","strokeWidth":2}],
 ]}],
 ["Atlassian: Table (Branches)",{name:"Table",width:640,height:230,parts:[
  [10,0,150,20,"Branch","none","none","#596780",11,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [270,0,40,20,"Behind","none","none","#596780",11,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [310,0,40,20,"Ahead","none","none","#596780",11,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"alignRight":true}],
  [370,0,90,20,"Updated","none","none","#596780",11,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [460,0,90,20,"Pull request","none","none","#596780",11,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [550,0,40,20,"Builds","none","none","#596780",11,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [10,20,630,10,"","none","#DFE1E5","#000000",12,false,false,false,"line",false,2,{"font":"Arial","strokeWidth":2}],
  [0,26,640,30,"","#FAFBFC","none","#000000",12,false,false,false,null,false,2,{"font":"Arial","strokeWidth":1}],
  [10,31,50,20,"staging","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [60,31,65,20,"Main Branch","#EDEEEF","none","#596780",11,false,false,true,null,true,2,{"font":"Arial","strokeWidth":1,"radius":3}],
  [370,31,50,20,"28 minutes ago","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [565,33,16,16,"•••","#0057D8","none","#ffffff",10,false,false,false,"ellipse",true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [595,28,40,24,"","#42526E","none","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1,"radius":5.5200000000000005}],
  [605,38,4,4,"","#ffffff","none","#000000",12,false,false,false,"ellipse",false,2,{"font":"Arial","strokeWidth":1}],
  [613,38,4,4,"","#ffffff","none","#000000",12,false,false,false,"ellipse",false,2,{"font":"Arial","strokeWidth":1}],
  [621,38,4,4,"","#ffffff","none","#000000",12,false,false,false,"ellipse",false,2,{"font":"Arial","strokeWidth":1}],
  [10,61,240,20,"abhin/repo/api/allow_repo_updates","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [270,66,80,10,"","#3384FF","none","#000000",12,false,false,false,"atlassian-table-progress",false,2,{"font":"Arial","strokeWidth":1,"barPos":80,"barFill":"#F2F2F2"}],
  [270,73,40,20,"107","none","none","#596780",10,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [310,73,40,20,"3","none","none","#596780",10,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"alignRight":true}],
  [370,61,50,20,"5 minutes ago","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [460,61,50,20,"#10258","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [510,61,40,20,"OPEN","#CCE0FF","none","#3384FF",11,false,true,true,null,true,2,{"font":"Arial","strokeWidth":1,"radius":3}],
  [565,63,16,16,"•••","#0057D8","none","#ffffff",10,false,false,false,"ellipse",true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [10,91,240,20,"zdavis/BBCDEV-1577","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [270,96,80,10,"","#3384FF","none","#000000",12,false,false,false,"atlassian-table-progress",false,2,{"font":"Arial","strokeWidth":1,"barPos":80,"barFill":"#F2F2F2"}],
  [270,103,40,20,"103","none","none","#596780",10,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [310,103,40,20,"2","none","none","#596780",10,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"alignRight":true}],
  [370,91,50,20,"5 minutes ago","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [460,91,50,20,"#10232","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [510,91,40,20,"OPEN","#CCE0FF","none","#3384FF",11,false,true,true,null,true,2,{"font":"Arial","strokeWidth":1,"radius":3}],
  [565,93,16,16,"•••","#0057D8","none","#ffffff",10,false,false,false,"ellipse",true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [10,121,240,20,"tkells/BBCDEV-1631-fix-require-account=access","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [270,126,80,10,"","#3384FF","none","#000000",12,false,false,false,"atlassian-table-progress",false,2,{"font":"Arial","strokeWidth":1,"barPos":80,"barFill":"#F2F2F2"}],
  [270,133,40,20,"7","none","none","#596780",10,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [310,133,40,20,"1","none","none","#596780",10,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"alignRight":true}],
  [370,121,50,20,"25 minutes ago","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [460,121,50,20,"#10267","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [510,121,40,20,"OPEN","#CCE0FF","none","#3384FF",11,false,true,true,null,true,2,{"font":"Arial","strokeWidth":1,"radius":3}],
  [565,123,16,16,"•••","#0057D8","none","#ffffff",10,false,false,false,"ellipse",true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [10,151,240,20,"jmooring/BBDEV-1603","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [270,156,80,10,"","#3384FF","none","#000000",12,false,false,false,"atlassian-table-progress",false,2,{"font":"Arial","strokeWidth":1,"barPos":80,"barFill":"#F2F2F2"}],
  [270,163,40,20,"2","none","none","#596780",10,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [310,163,40,20,"14","none","none","#596780",10,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"alignRight":true}],
  [370,151,50,20,"29 minutes ago","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [460,151,50,20,"#10244","none","none","#0057D8",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [510,151,40,20,"OPEN","#CCE0FF","none","#3384FF",11,false,true,true,null,true,2,{"font":"Arial","strokeWidth":1,"radius":3}],
  [565,153,16,16,"","#008465","none","#ffffff",10,false,false,false,"atlassian-checkbox",false,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [10,179,630,10,"","none","#DFE1E5","#000000",12,false,false,false,"line",false,2,{"font":"Arial","strokeWidth":2}],
  [530,61,110,78,"","#ffffff","#DFE1E5","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1,"radius":3.12}],
  [530,67,110,33,"View source","#F4F5F7","none","#253858",12,true,false,false,null,true,10,{"font":"Arial","strokeWidth":1}],
  [530,100,110,33,"Delete branch","none","none","#253858",12,true,false,false,null,true,10,{"font":"Arial","strokeWidth":1}],
 ]}],
 ["Atlassian: Table with action",{name:"Table with action",width:350,height:30,parts:[
  [0,0,50,20,"Details","none","none","#3384FF",11,true,true,false,null,true,2,{font:"Arial",wrap:true}],
  [70,0,40,20,"Diff","none","none","#596780",11,true,true,false,null,true,2,{font:"Arial",wrap:true}],
  [130,0,60,20,"Commits","none","none","#596780",11,true,true,false,null,true,2,{font:"Arial",wrap:true}],
  [200,0,90,20,"Challenges","none","none","#596780",11,true,true,false,null,true,2,{font:"Arial",wrap:true}],
  [0,20,350,10,"","none","#DFE1E5",null,12,false,false,false,"line",false,2,{strokeWidth:2}],
  [0,20,40,10,"","none","#3384FF",null,12,false,false,false,"line",false,2,{strokeWidth:2}],
 ]}],
]);
// Draw.io v31.4.2 Sidebar-Atlassian.js toggle templates.
const atlassianToggles=new Map([
 ["Atlassian: Subtle toggle",{name:"Subtle toggle",width:30,height:16,parts:[
  [0,0,30,16,"","#36B37E","none","#000000",20,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1,"radius":8}],
  [16,2,12,12,"","#ffffff","none","#000000",20,false,false,false,"ellipse",false,2,{"font":"Arial","strokeWidth":1}],
  [4,5,6,5,"","none","#ffffff","#000000",20,false,false,false,"inline-edit-path",false,2,{"font":"Arial","strokeWidth":1,"path":"M0 3.3333333333333335L1.5 5L6 0"}],
 ]}],
 ["Atlassian: Bold toggle",{name:"Bold toggle",width:40,height:20,parts:[
  [0,0,40,20,"","#36B37E","none","#000000",20,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1,"radius":10}],
  [22,2,16,16,"","#ffffff","none","#000000",20,false,false,false,"ellipse",false,2,{"font":"Arial","strokeWidth":1}],
  [6,5,10,8,"","none","#ffffff","#000000",20,false,false,false,"inline-edit-path",false,2,{"font":"Arial","strokeWidth":2,"path":"M0 5.333333333333333L2.5 8L10 0"}],
 ]}],
 ["Atlassian: Bold toggle with tooltip",{name:"Bold toggle with tooltip",width:280,height:112,parts:[
  [0,0,240,20,"Allow pull requests","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [0,25,40,20,"","#36B37E","none","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1,"radius":10}],
  [22,27,16,16,"","#ffffff","none","#000000",12,false,false,false,"ellipse",false,2,{"font":"Arial","strokeWidth":1}],
  [6,30,10,8,"","none","#ffffff","#000000",12,false,false,false,"inline-edit-path",false,2,{"font":"Arial","strokeWidth":2,"path":"M0 5.333333333333333L2.5 8L10 0"}],
  [45,25,115,20,"Disable pull requests","#172B4D","none","#ffffff",11,false,false,true,null,true,2,{"font":"Arial","strokeWidth":1,"radius":2}],
  [0,50,280,20,"Allow other users to merge this branch via pull request","none","none","#596780",11,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [5,75,12,12,"Rewriting history","#F0F2F5","#D8DCE3","#000000",12,true,false,true,"checkbox2",true,10,{"font":"Arial","strokeWidth":1,"radius":1.7999999999999998,"labelOutside":true,"atlassianCheckbox":true,"checkedFill":"#0057D8"}],
  [5,100,12,12,"Branch deletion","#F0F2F5","#D8DCE3","#000000",12,true,false,true,"checkbox2",true,10,{"font":"Arial","strokeWidth":1,"radius":1.7999999999999998,"labelOutside":true,"atlassianCheckbox":true,"checkedFill":"#0057D8"}],
 ]}],
 ["Atlassian: Bold toggle disabled (Subscribed)",{name:"Bold toggle disabled",width:110,height:20,parts:[
  [0,2,30,16,"","#36B37E","none","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1,"radius":8}],
  [16,4,12,12,"","#9AD9BE","none","#000000",12,false,false,false,"ellipse",false,2,{"font":"Arial","strokeWidth":1}],
  [4,7,6,5,"","none","#9AD9BE","#000000",12,false,false,false,"inline-edit-path",false,2,{"font":"Arial","strokeWidth":1,"path":"M0 3.3333333333333335L1.5 5L6 0"}],
  [35,0,75,20,"Subscribed","#172B4D","none","#ffffff",11,false,false,true,null,true,2,{"font":"Arial","strokeWidth":1,"radius":2}],
 ]}],
 ["Atlassian: Bold toggle disabled (Cancelled)",{name:"Bold toggle disabled",width:110,height:20,parts:[
  [0,0,40,20,"","#F1F2F4","none","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1,"radius":10}],
  [2,2,16,16,"","#C2C7D0","none","#000000",12,false,false,false,"ellipse",false,2,{"font":"Arial","strokeWidth":1}],
  [28,7,6,6,"","none","#C2C7D0","#000000",12,false,false,false,"inline-edit-path",false,2,{"font":"Arial","strokeWidth":2,"path":"M0 0L6 6M6 0L0 6"}],
  [45,0,65,20,"Cancelled","#172B4D","none","#ffffff",11,false,false,true,null,true,2,{"font":"Arial","strokeWidth":1,"radius":2}],
 ]}],
 ["Atlassian: Bold subtle disabled",{name:"Bold subtle disabled",width:110,height:20,parts:[
  [0,2,30,16,"","#F1F2F4","none","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1,"radius":8}],
  [2,4,12,12,"","#C2C7D0","none","#000000",12,false,false,false,"ellipse",false,2,{"font":"Arial","strokeWidth":1}],
  [20,7,5,5,"","none","#C2C7D0","#000000",12,false,false,false,"inline-edit-path",false,2,{"font":"Arial","strokeWidth":1,"path":"M0 0L5 5M5 0L0 5"}],
  [45,0,65,20,"Cancelled","#172B4D","none","#ffffff",11,false,false,true,null,true,2,{"font":"Arial","strokeWidth":1,"radius":2}],
 ]}],
]);
// Draw.io v31.4.2 Sidebar-Atlassian.js Comment and Discussion templates.
const atlassianDiscussions=new Map([
 ["Atlassian: Comment (Author)",{name:"Comment",width:470,height:125,parts:[
  [0,0,32,32,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [40,0,90,20,"Jim Bunnings","none","none","#000000",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [125,0,55,20,"AUTHOR","#F2F3F5","none","#596780",10,false,true,true,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"radius":1}],
  [190,0,110,20,"30, August 2016","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [40,20,240,20,"Thanks for the write-up.","none","none","#000000",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [40,45,430,60,"You've mentioned the reasons for changing the name. But what were the reasons for holding onto the old name so long? I remember @Jesse Byler suggesting the name change back in January in: Re: Y U NO use Confluence","none","none","#000000",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"captionStyles":[["@Jesse Byler",{"fill":"#4c9aff"},128]],"wrap":true,"vertical":"top","top":0}],
  [40,105,240,20,"Reply • Edit • Delete • Like","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
 ]}],
 ["Atlassian: Linear discussion",{name:"Linear discussion",width:470,height:125,parts:[
  [0,0,24,24,"Martin Papy 27, April 16 \nHi Sam, I have ordered your new 24\" monitor. When it arrives, I will notify you \nand you can come and collect it from teh IT department.","#ffffff","#253858","#000000",12,true,false,false,"mxgraph.ios7.icons.user",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["Martin Papy",{"font-weight":"700","fill":"#596780"},0],[" 27, April 16 ",{"fill":"#596780"},11]],"wrap":true,"vertical":"top","top":-10,"labelOutside":true,"iosIcon":"User"}],
  [0,75,24,24,"Sam Lawrence 27, April 16 \nAre we still proviging 24\" monitors? I thought we only provided laptops now...;\ncan you confirm. @Martin ?","#ffffff","#253858","#000000",12,true,false,false,"mxgraph.ios7.icons.user",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["Sam Lawrence",{"font-weight":"700","fill":"#596780"},0],[" 27, April 16 ",{"fill":"#596780"},12],["@Martin",{"fill":"#4c9aff"},124]],"wrap":true,"vertical":"top","top":-10,"labelOutside":true,"iosIcon":"User"}],
 ]}],
 ["Atlassian: Nested discussion",{name:"Nested discussion",width:450,height:160,parts:[
  [0,0,32,32,"Raj Shah 12, November 2016\n@Matthew Wu, can we re-run this once create/edit is out the door?\nReply • Edit • Delete • Like","#ffffff","#253858","#000000",12,true,false,false,"mxgraph.ios7.icons.user",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["Raj Shah",{"font-weight":"700","fill":"#596780"},0],[" 12, November 2016",{"fill":"#596780"},8],["@Matthew Wu",{"fill":"#4c9aff"},27],["Reply • Edit • Delete • Like",{"fill":"#596780"},93]],"wrap":true,"vertical":"top","top":-10,"labelOutside":true,"iosIcon":"User"}],
  [40,75,16,16,"Matthew WuAUTHOR 13, November 2016\nSure we can do that. We have a summary report every month. This is\nthe last one: Mobile Feedback Scorecard - October 2016\nReply • Edit • Delete • Like","#ffffff","#253858","#000000",12,true,false,false,"mxgraph.ios7.icons.user",true,5,{"font":"Arial","strokeWidth":1,"captionStyles":[["Matthew Wu",{"font-weight":"700","fill":"#596780"},0],["AUTHOR",{"font-weight":"700","font-size":"10"},10],[" 13, November 2016",{"fill":"#596780"},16],["Reply • Edit • Delete • Like",{"fill":"#596780"},157]],"wrap":true,"vertical":"top","top":-10,"labelOutside":true,"iosIcon":"User"}],
 ]}],
 ["Atlassian: Comment (Actions)",{name:"Comment",width:320,height:213,parts:[
  [0,0,90,20,"Comment","none","none","#000000",15,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [0,20,320,10,"","none","#596780","#000000",12,false,false,false,"line",false,2,{"font":"Arial","strokeWidth":1}],
  [20,40,32,32,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [60,40,90,20,"Jim Bunnings","none","none","#000000",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [150,40,110,20,"30, August 2016","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [60,60,240,20,"Thanks for the write-up.","none","none","#000000",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [60,85,260,55,"You've mentioned the reasons for changing the name. But what were the reasons for holding onto the old name so long?","none","none","#000000",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true,"vertical":"top","top":0}],
  [60,140,240,20,"Reply • Likes","none","none","#596780",12,true,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"wrap":true}],
  [20,180,32,32,"","#ffffff","#253858","#000000",12,false,false,false,"mxgraph.ios7.icons.user",false,2,{"font":"Arial","strokeWidth":1,"iosIcon":"User"}],
  [60,180,260,33,"Type something","#ffffff","#DEE1E6","#596780",12,true,false,true,null,true,5,{"font":"Arial","strokeWidth":2,"radius":2.9699999999999998}],
  [292,189.5,14,14,"","#42526E","#42526E","#000000",12,false,false,false,"inline-edit-path",false,2,{"font":"Arial","strokeWidth":1,"path":"M7 0V14M0 7H14"}],
  [280,28,40,24,"","#42526E","none","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1,"radius":5.5200000000000005}],
  [290,38,4,4,"","#ffffff","none","#000000",12,false,false,false,"ellipse",false,2,{"font":"Arial","strokeWidth":1}],
  [298,38,4,4,"","#ffffff","none","#000000",12,false,false,false,"ellipse",false,2,{"font":"Arial","strokeWidth":1}],
  [306,38,4,4,"","#ffffff","none","#000000",12,false,false,false,"ellipse",false,2,{"font":"Arial","strokeWidth":1}],
  [190,61,130,78,"","#ffffff","#DFE1E5","#000000",12,false,false,true,null,false,2,{"font":"Arial","strokeWidth":1,"radius":3.12,"shadow":true}],
  [190,67,130,33,"Edit","#F4F5F7","none","#253858",12,true,false,false,null,true,10,{"font":"Arial","strokeWidth":1}],
  [190,100,130,33,"Delete","none","none","#253858",12,true,false,false,null,true,10,{"font":"Arial","strokeWidth":1}],
 ]}],
]);
// Draw.io v31.4.2 Sidebar-Atlassian.js date-picker templates.
const atlassianDatePickers=new Map([
 ["Atlassian: Date picker",{name:"Date picker",width:240,height:58,parts:[
  [0,0,240,20,"Due date","none","none","#596780",11,true,true,false,null,true,2,{"font":"\"Architects Daughter\", cursive","strokeWidth":1}],
  [0,25,150,33,"Your name","#F7F8F9","#DEE1E6","#596780",12,true,false,true,null,true,5,{"font":"\"Architects Daughter\", cursive","strokeWidth":2,"radius":2.9699999999999998}],
  [121,32.5,18,18,"","#5A6881","none","#000000",20,false,false,false,"atlassian-calendar",false,2,{"font":"\"Architects Daughter\", cursive","strokeWidth":1}],
 ]}],
 ["Atlassian: The Title",{name:"The Title",width:240,height:58,parts:[
  [0,0,240,20,"Due date","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [0,25,150,33,"Your name","#F7F8F9","#DEE1E6","#596780",12,true,false,true,null,true,5,{"font":"Arial","strokeWidth":2,"radius":2.9699999999999998}],
  [121,32.5,18,18,"","#5A6881","none","#000000",12,false,false,false,"atlassian-calendar",false,2,{"font":"Arial","strokeWidth":1}],
 ]}],
 ["Atlassian: Date picker (expanded)",{name:"Date picker",width:320,height:415,parts:[
  [0,0,240,20,"Due date","none","none","#596780",11,true,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [0,25,150,33,"Today","#ffffff","#0057D8","#253858",12,true,false,true,null,true,5,{"font":"Arial","strokeWidth":2,"radius":2.9699999999999998}],
  [121,32.5,18,18,"","#253858","none","#000000",12,false,false,false,"atlassian-calendar",false,2,{"font":"Arial","strokeWidth":1}],
  [0,65,320,350,"","#ffffff","#DFE1E5","#000000",12,false,false,false,null,false,2,{"font":"Arial","strokeWidth":1,"shadow":true,"radius":5}],
  [60,81,200,40,"November 2015","none","none","#253858",16,false,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [16,81,50,40,"<","none","none","#253858",19,false,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [254,81,50,40,">","none","none","#253858",19,false,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [20,121,40,40,"SUN","none","none","#999999",12,false,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [60,121,40,40,"MON","none","none","#999999",12,false,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [100,121,40,40,"TUE","none","none","#999999",12,false,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [140,121,40,40,"WED","none","none","#999999",12,false,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [180,121,40,40,"THU","none","none","#999999",12,false,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [220,121,40,40,"FRI","none","none","#999999",12,false,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [260,121,40,40,"SAT","none","none","#999999",12,false,true,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [20,161,40,40,"31","none","none","#999999",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [60,161,40,40,"1","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [100,161,40,40,"2","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [140,161,40,40,"3","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [180,161,40,40,"4","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [220,161,40,40,"5","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [260,161,40,40,"6","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [20,201,40,40,"7","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [60,201,40,40,"8","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [100,201,40,40,"9","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [140,201,40,40,"10","none","none","#0057D8",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1,"underline":true}],
  [180,201,40,40,"11","#ECEDF0","none","#000000",16,false,false,true,null,true,2,{"font":"Arial","strokeWidth":1,"radius":4}],
  [220,201,40,40,"12","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [260,201,40,40,"13","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [20,241,40,40,"14","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [60,241,40,40,"15","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [100,241,40,40,"16","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [140,241,40,40,"17","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [180,241,40,40,"18","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [220,241,40,40,"19","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [260,241,40,40,"20","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [20,281,40,40,"21","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [60,281,40,40,"22","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [100,281,40,40,"23","none","none","#999999",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [140,281,40,40,"24","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [180,281,40,40,"25","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [220,281,40,40,"26","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [260,281,40,40,"27","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [20,321,40,40,"28","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [60,321,40,40,"29","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [100,321,40,40,"30","none","none","#000000",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [140,321,40,40,"1","none","none","#999999",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [180,321,40,40,"2","none","none","#999999",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [220,321,40,40,"3","none","none","#999999",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [260,321,40,40,"4","none","none","#999999",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [20,361,40,40,"5","none","none","#999999",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [60,361,40,40,"6","none","none","#999999",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [100,361,40,40,"7","none","none","#999999",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [140,361,40,40,"8","none","none","#999999",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [180,361,40,40,"9","none","none","#999999",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [220,361,40,40,"10","none","none","#999999",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
  [260,361,40,40,"11","none","none","#999999",16,false,false,false,null,true,2,{"font":"Arial","strokeWidth":1}],
 ]}],
]);
const atlassianCompositeKeys=[...atlassianComposites.keys()];
const atlassianAnnotations=[...atlassianPrimitives.keys()].flatMap(kind=>{
 if(kind==='Atlassian: Avatar (Tiny)')return [kind,...atlassianAvatars.keys()];
 if(kind==='Atlassian: Subtle Badge')return [kind,...atlassianBanners.keys()];
 if(kind==='Atlassian: Button (Primary)')return [...atlassianCompositeKeys.slice(0,6),kind];
 if(kind==='Atlassian: Button (Link)')return [kind,...atlassianCompositeKeys.slice(6,12),...[...atlassianGroupedButtons.keys()].slice(0,2),atlassianCompositeKeys[12],...[...atlassianGroupedButtons.keys()].slice(2)];
 if(kind===atlassianCheckboxOff)return [kind,atlassianCheckboxGroup,...atlassianDropdownButtons.keys(),...atlassianFlags.keys(),...atlassianInlineDialogs.keys(),...atlassianInlineEdits.keys(),atlassianInlineMessage,atlassianCompositeKeys[13]];
 if(kind==='Atlassian: Lozenge (moved, bold)')return [kind,...atlassianCompositeKeys.slice(14,16),...atlassianModalDialogs.keys(),...[...atlassianAvatarSelects.keys()].slice(0,2),atlassianErrorMessage,atlassianProgressTracker,atlassianRadioGroup,...atlassianSingleSelects.keys(),...atlassianTables.keys()];
 if(kind==='Atlassian: Tag link')return [kind,...atlassianCompositeKeys.slice(16,18)];
 if(kind==='Atlassian: Tooltip'){
  const fields=atlassianCompositeKeys.slice(18),lastTooltip=fields.indexOf('Atlassian: Text field with tooltip variant 2');
  return [...fields.slice(0,lastTooltip+1),...atlassianToggles.keys(),kind,...atlassianDiscussions.keys(),...atlassianDatePickers.keys(),...fields.slice(lastTooltip+1)];
 }
 return [kind];
});
const issueShape='Atlassian: Issue';
// Issue glyphs from the pinned Atlassian stencil bundle.
const atlassianIssueIcons={
 story:[100,100,"#61b659","M27.51 82.04L50 57.32L72.49 83.02L72.49 16.15L27.51 16.15ZM90.19 0C96.2 0 100 3.64 100 9.9L100 92.13C100 96.74 96.95 100 92.41 100L7.2 100C3.1 100 0 98.04 0 92.69L0 8.34C0 3.56 3.4 0 8.18 0Z"],
 task:[100,100,"#5ea3e4","M37.29 72.62C40.46 75.16 44.76 76.04 48.09 72.69L77.1 38.76C79.79 35.86 81.84 29.92 77.47 25.91C72.52 22.15 67.66 24.16 64.4 27.75L42.44 55.51L31.05 46.25C27.51 43.34 23.08 42.44 19.74 46.18C16.72 49.76 17.18 55.61 20.55 58.67ZM90.19 0C96.2 0 100 3.64 100 9.9L100 92.13C100 96.74 96.95 100 92.41 100L7.2 100C3.1 100 0 98.04 0 92.69L0 8.34C0 3.56 3.4 0 8.18 0Z"],
 subtask:[100,100,"#5ea3e4","M24.8 52.9L24.8 24.5L53.2 24.5L53.2 39.6L44.6 39.6C40.1 39.6 37.8 42.3 37.8 46.6C37.8 47.8 37.8 51.7 37.8 52.9L24.8 52.9ZM75 83.1C79.7 83.1 82.6 79.7 82.6 74.4L82.6 47.9C82.6 42.4 79.4 39.6 74.3 39.6L60.9 39.6L60.9 23.2C60.9 18.5 57.8 16.2 54 16.1L24.1 16.1C18.1 16.1 16.1 18.1 16.1 24.2L16.1 55.1C16.1 59.9 18.3 62.5 22.9 62.5L37.7 62.5L37.7 75.4C37.7 80.6 40.4 83.1 45.7 83.1L75 83.1ZM90.2 0C96.2 0 100 3.6 100 9.9L100 92.1C100 96.7 96.9 100 92.4 100L7.2 100C3.1 100 0 98 0 92.7L0 8.3C0 3.6 3.4 0 8.2 0L90.2 0Z"],
 feature:[100,100,"#61b659","M20.6 43.05L20.6 57.5L41.07 57.5L41.07 77.55L58.89 77.55L58.89 57.5L79.4 57.5L79.4 43.05L58.89 43.05L58.89 22.45L41.07 22.45L41.07 43.05ZM90.19 0C96.2 0 100 3.64 100 9.9L100 92.13C100 96.74 96.95 100 92.41 100L7.2 100C3.1 100 0 98.04 0 92.69L0 8.34C0 3.56 3.4 0 8.18 0Z"],
 bug:[100,100,"#ce0000","M50.39 73.31C64.49 73.31 73.56 62.97 73.56 50.24C73.56 36.11 64.92 25.57 50.39 25.57C35.5 25.57 27 36.35 27 50.1C27 63.58 38.33 73.31 50.39 73.31ZM90.19 0C96.2 0 100 3.64 100 9.9L100 92.13C100 96.74 96.95 100 92.41 100L7.2 100C3.1 100 0 98.04 0 92.69L0 8.34C0 3.56 3.4 0 8.18 0Z"],
 techtask:[100,100,"#999c95","M43.73 49.11C43.67 45.62 45.81 43.41 49.63 43.34C52.61 43.45 55.1 45.36 55.1 49.11C55.1 52.45 52.54 54.78 49.63 54.78C46.06 54.78 43.73 52.64 43.73 49.11ZM27.7 49.48C27.7 62.79 36.52 70.89 50 70.89C61.01 70.89 70.69 62.08 70.69 49.48C70.69 35.31 61.26 28.07 50 27.68C35.57 27.94 27.47 36.3 27.7 49.48ZM20.85 49.54C20.54 32.16 31.22 21.14 50.26 20.79C65.11 21.3 77.55 30.85 77.55 49.54C77.55 66.16 64.78 77.78 50.26 77.78C32.48 77.78 20.85 67.1 20.85 49.54ZM90.19 0C96.2 0 100 3.64 100 9.9L100 92.13C100 96.74 96.95 100 92.41 100L7.2 100C3.1 100 0 98.04 0 92.69L0 8.34C0 3.56 3.4 0 8.18 0ZM85.94 5.29L12.6 5.29C8.33 5.29 5.29 8.47 5.29 12.74L5.29 88.18C5.29 92.96 8.06 94.71 11.73 94.71L87.92 94.71C91.98 94.71 94.71 91.8 94.71 87.67L94.71 14.15C94.71 8.54 91.31 5.29 85.94 5.29Z"],
 epic:[100,100,"#9e4add","M71.72 49.21C74.39 44.31 72.22 41.07 68.71 41.11L49.08 42.05L51.98 23.66C52.33 18.74 46.01 18.75 43.88 21.9L28.3 50.56C25.72 55.57 27.17 58.04 31.83 58.04L52.5 56.07L47.73 74.25C46.45 78.84 54.56 80.67 56.55 77.36ZM90.19 0C96.2 0 100 3.64 100 9.9L100 92.13C100 96.74 96.95 100 92.41 100L7.2 100C3.1 100 0 98.04 0 92.69L0 8.34C0 3.56 3.4 0 8.18 0Z"],
 improvement:[100,100,"#61b659","M44.08 39.91L44.08 74.62C44.08 78.58 47.37 80.53 50.09 80.53C53.74 80.53 56.23 77.65 56.23 74.3L56.23 40.26L68.49 52.57C70.86 55.12 74.31 55.61 77.34 53.15C80.34 50.22 79.5 46.32 77.4 44.25L54.45 21.3C52.09 18.83 47.84 18.92 45.5 21.24L22.68 44.12C19.77 46.81 20.44 50.91 22.34 52.86C24.42 54.87 28.05 55.63 31.01 53.13ZM90.19 0C96.2 0 100 3.64 100 9.9L100 92.13C100 96.74 96.95 100 92.41 100L7.2 100C3.1 100 0 98.04 0 92.69L0 8.34C0 3.56 3.4 0 8.18 0Z"],
 fault:[100,100,"#f8902f","M53.71 56.64C61.91 57.57 69 56.51 74.41 51.9C79.57 46.78 80.61 40.51 79.45 34.43L68.35 42.13C65.42 43.92 61.24 42.38 58.89 38.81C56.72 35.59 56.41 30.97 58.96 29.34L70.85 21.62C63.44 18.88 54.39 19.06 47.79 24.78C41.86 30.19 41.9 38.9 43.6 43.75L22.89 65.58C19.75 69.21 20.31 74.3 24.44 77.41C27.89 80.16 32.38 80.14 35.03 77.55ZM90.19 0C96.2 0 100 3.64 100 9.9L100 92.13C100 96.74 96.95 100 92.41 100L7.2 100C3.1 100 0 98.04 0 92.69L0 8.34C0 3.56 3.4 0 8.18 0Z"],
 change:[100,100,"#9e4add","M90.19 0C96.2 0 100 3.64 100 9.9L100 92.13C100 96.74 96.95 100 92.41 100L7.2 100C3.1 100 0 98.04 0 92.69L0 8.34C0 3.56 3.4 0 8.18 0ZM38.55 83.84L38.55 71.85L81.62 71.85L81.62 62.59L38.55 62.59L38.55 51.51L18.08 67.68ZM60.84 46.03L81.31 29.87L60.84 13.71L60.84 24.79L17.78 24.79L17.78 34.04L60.84 34.04Z"],
 access:[100,100,"#f8902f","M43.47 40.74L43.47 33.41C43.47 29.57 46.13 27.41 50.31 27.41C54.43 27.41 56.48 30.3 56.48 33.49L56.48 40.74ZM64.28 40.74L64.28 31.49C64.28 24.17 58.14 18.82 50.56 18.82C42.72 18.82 35.29 23.21 35.29 31.58L35.29 40.74L26.7 40.74L26.7 78.36L72.42 78.36L72.42 40.74ZM90.19 0C96.2 0 100 3.64 100 9.9L100 92.13C100 96.74 96.95 100 92.41 100L7.2 100C3.1 100 0 98.04 0 92.69L0 8.34C0 3.56 3.4 0 8.18 0Z"],
 purchase:[100,100,"#61b659","M47.21 79.08L53.47 79.21L53.47 72.83C59.66 71.67 62.66 67.58 63.93 64.78C65.47 62.47 65.69 55.08 62.49 50.62C59.39 46.91 55.47 45.06 50.85 44.21C45.05 42.93 42.6 40.88 43.05 38.16C43.95 35.09 46.09 33.32 50.54 32.99C55.87 33.03 59.73 34.88 62.45 35.96L63.98 29.62C61.25 27.59 56.46 26.06 53.47 25.45L53.47 20.32L47.21 20.32L47.21 25.85C43.02 26.5 39.09 28.37 36.02 32.91C33.94 35.39 34 42.05 36.12 44.77C37.93 48.05 43.41 51.23 48.46 52.24C54.11 53.53 55.92 55.72 55.86 58.73C55.73 61.45 53.65 64.06 49.01 64.69C44.8 65.16 41.96 62.72 39.2 60.68L35.28 67.28C37.88 70.67 42.16 72.07 47.21 73.01ZM90.19 0C96.2 0 100 3.64 100 9.9L100 92.13C100 96.74 96.95 100 92.41 100L7.2 100C3.1 100 0 98.04 0 92.69L0 8.34C0 3.56 3.4 0 8.18 0Z"],
 ithelp:[100,100,"#5ea3e4","M22.9 62.8L22.9 24.8L76.9 24.8L76.9 62.8L22.9 62.8ZM21 67.6L40.9 67.7L41.5 71.2C41.9 73 40.8 74.7 39.1 75.2C36.9 76 34.6 76.4 32.3 76.4L27.9 76.4L27.9 80.4L69.5 80.4L69.5 76.4L65.8 76.4C63.8 76.5 61.7 76.2 59.8 75.5C58.1 75.1 57 73.4 57.3 71.6C57.3 71.6 57.3 71.5 57.3 71.5L58.2 67.7L78.2 67.7C79.9 67.6 81.4 66.3 81.8 64.6L81.9 23C81.7 21.1 80.1 19.6 78.2 19.7L21.2 19.7C19.6 19.9 18.3 21.3 18.2 23L18.2 63.9C18 65.7 19.2 67.4 21 67.6C21 67.6 21 67.6 21 67.6ZM90.2 0C96.2 0 100 3.6 100 9.9L100 92.1C100 96.7 96.9 100 92.4 100L7.2 100C3.1 100 0 98 0 92.7L0 8.3C0 3.6 3.4 0 8.2 0L90.2 0Z"],
 blocker:[99.52,99.56,"#ce0000","M49.96 99.56C20.35 99.56 0 75.22 0 50.71C0 20.76 23.39 0 49.84 0C75.57 0 99.52 20.15 99.52 50.17C99.52 78.12 75.94 99.56 49.96 99.56ZM29.47 81.04C34.92 85 42.29 87.11 51.31 87.11C67.71 87.11 87.23 72.64 87.23 49.03C87.23 41.56 84.14 34.31 80.94 29.51ZM20.22 72.65L72.64 20.2C66.69 15.92 60.02 12.26 48.96 12.31C31.22 12.31 12.36 27.66 12.36 49.55C12.36 59.46 15.9 67.01 20.22 72.65Z"],
 critical:[57.85,100.19,"#ce0000","M23.06 86.24C23.06 82.46 26.21 80.6 28.8 80.6C32.3 80.6 34.67 83.35 34.67 86.55L34.67 94.24C34.67 97.43 32.3 100.19 28.8 100.19C26.21 100.19 23.06 98.33 23.06 94.54ZM23.21 20.13L10.73 32.76C7.9 35.16 4.44 34.42 2.45 32.5C0.64 30.65 0 26.73 2.77 24.16L24.57 2.31C26.8 0.09 30.86 0 33.12 2.36L55.04 24.28C57.04 26.26 57.85 29.98 54.98 32.78C52.09 35.13 48.79 34.66 46.53 32.23L34.82 20.47L34.82 65.67C34.82 68.86 32.44 71.62 28.95 71.62C26.36 71.62 23.21 69.76 23.21 65.97Z"],
 major:[90.84,101.24,"#ce0000","M4.69 84.67C0 90 2.77 95.65 5.4 97.92C8.39 100.72 14.36 101.08 17.32 98L46.05 69.3L73.89 97.39C77.67 101.24 83.24 101.04 86.92 97.78C90.84 93.71 90.4 88.63 87.97 85.77L54.25 51.74C50.42 47.36 44.33 45.13 38.89 50.55ZM4.07 38.57C0.49 42.32 1.77 48.6 5.24 51.5C8.37 53.97 13.95 54.61 16.99 51.64L45.88 22.72L74.17 51.08C77.42 54.18 83.3 54.77 87.27 50.58C89.88 47.55 90.36 41.93 87.81 39.2L52.68 3.68C48.93 0.06 42.58 0 39.34 3.5Z"],
 minor:[90.84,101.24,"#2a8735","M4.69 16.58C0 11.24 2.77 5.59 5.4 3.33C8.39 0.52 14.36 0.16 17.32 3.24L46.05 31.94L73.89 3.85C77.67 0 83.24 0.2 86.92 3.46C90.84 7.53 90.4 12.61 87.97 15.47L54.25 49.5C50.42 53.88 44.33 56.11 38.89 50.69ZM4.07 62.67C0.49 58.92 1.77 52.64 5.24 49.75C8.37 47.27 13.95 46.64 16.99 49.6L45.88 78.52L74.17 50.16C77.42 47.06 83.3 46.47 87.27 50.66C89.88 53.69 90.36 59.31 87.81 62.04L52.68 97.56C48.93 101.18 42.58 101.24 39.34 97.74Z"],
 trivial:[80.99,100.26,"#9aa1b2","M32.5 28.19L15.02 45.87C11.06 49.22 6.22 48.19 3.43 45.5C0.89 42.9 0 37.42 3.88 33.83L34.4 3.23C37.53 0.13 43.21 0 46.37 3.3L77.05 33.99C79.86 36.76 80.99 41.97 76.97 45.89C72.92 49.18 68.31 48.53 65.14 45.12L48.75 28.66L48.75 91.94C48.75 96.4 45.42 100.26 40.53 100.26C36.9 100.26 32.5 97.66 32.5 92.36Z"],
};
const atlassianIssueStatuses={todo:['TO DO',40],inprogress:['IN PROGRESS',80],inreview:['IN REVIEW',70],done:['DONE',40]};
const defaultIssueData=[['ID','ID'],['Type','Story'],['Priority','Blocker'],['Status','In progress']];
const bootstrapCompositeData=[
 ["Badge",1,130,40,[[0,0,130,40,"Notifications","#0085FC","none","#FFFFFF",14,true,false,true,"rrect",true,10],[100,10,20,20,"4","#ffffff","none","#000000",12,false,false,true,"rrect",true,4]]],
 ["Button group, horizontal",2,180,30,[[0,0,180,30,"","#6C767D","none","#ffffff",12,false,false,false,"anchor",false,4],[0,0,60,30,"Left","#6C767D","none","#ffffff",12,false,false,true,"leftButton",true,10],[60,0,60,30,"Middle","#6C767D","none","#ffffff",12,false,false,true,null,true,10],[120,0,60,30,"Right","#6C767D","none","#ffffff",12,false,false,true,"rightButton",true,10]]],
 ["Button group, horizontal",3,120,30,[[0,0,120,30,"","#6C767D","none","#ffffff",12,false,false,false,"anchor",false,4],[0,0,30,30,"1","#6C767D","none","#ffffff",12,false,false,true,"leftButton",true,10],[30,0,30,30,"2","#6C767D","none","#ffffff",12,false,false,true,null,true,10],[60,0,30,30,"3","#6C767D","none","#ffffff",12,false,false,true,null,true,10],[90,0,30,30,"4","#6C767D","none","#ffffff",12,false,false,true,"rightButton",true,10],[120,0,10,30,"","#6C767D","none","#ffffff",12,false,false,false,null,false,4],[130,0,30,30,"5","#6C767D","none","#ffffff",12,false,false,true,"leftButton",true,10],[160,0,30,30,"6","#6C767D","none","#ffffff",12,false,false,true,null,true,10],[190,0,30,30,"7","#6C767D","none","#ffffff",12,false,false,true,"rightButton",true,10],[220,0,10,30,"","#6C767D","none","#ffffff",12,false,false,false,null,false,4],[230,0,30,30,"8","#6C767D","none","#ffffff",12,false,false,true,"rrect",true,10]]],
 ["Button group, horizontal",4,120,30,[[0,0,120,30,"","#6C767D","none","#ffffff",12,false,false,false,"anchor",false,4],[0,0,30,30,"1","#6C767D","none","#ffffff",12,false,false,true,"leftButton",true,10],[30,0,30,30,"2","#6C767D","none","#ffffff",12,false,false,true,null,true,10],[60,0,30,30,"3","#6C767D","none","#ffffff",12,false,false,true,null,true,10],[90,0,30,30,"4","#6C767D","none","#ffffff",12,false,false,true,"rightButton",true,10],[120,0,10,30,"","#6C767D","none","#ffffff",12,false,false,false,null,false,4],[130,0,200,30,"Input Group Example","#FFFFFF","#CED4DA","#7D868C",12,true,false,true,"rrect",true,40],[130,0,30,30,"@","#E9ECEF","#CED4DA","#7D868C",12,false,false,true,"leftButton",true,4]]],
 ["Button group, horizontal",5,180,30,[[0,0,180,30,"","#6C767D","none","#ffffff",12,false,false,false,"anchor",false,4],[0,0,30,30,"1","#6C767D","none","#ffffff",12,false,false,true,"leftButton",true,10],[30,0,30,30,"2","#6C767D","none","#ffffff",12,false,false,true,null,true,10],[60,0,90,30,"Dropdown","#6C767D","none","#ffffff",12,true,false,true,"rightButton",true,4],[133,12.5,10,5,"","#ffffff","none","inherit",12,false,false,false,"triangle",false,4]]],
 ["Button group, vertical",6,60,180,[[0,0,60,180,"","#6C767D","none","#ffffff",12,false,false,false,"anchor",false,4],[0,0,60,30,"Button","#6C767D","none","#ffffff",12,false,false,true,"topButton",true,10],[0,30,60,30,"Button","#6C767D","none","#ffffff",12,false,false,true,null,true,10],[0,60,60,30,"Button","#6C767D","none","#ffffff",12,false,false,true,"bottomButton",true,10]]],
 ["Button group, vertical",7,90,180,[[0,0,90,180,"","#6C767D","none","#ffffff",12,false,false,false,"anchor",false,4],[0,0,90,30,"Button","#6C767D","none","#ffffff",12,false,false,true,"topButton",true,10],[0,30,90,30,"Button","#6C767D","none","#ffffff",12,false,false,true,null,true,10],[0,60,90,30,"Button","#6C767D","none","#ffffff",12,false,false,true,"bottomButton",true,10]]],
 ["Button group, vertical",8,90,180,[[0,0,90,180,"","#6C767D","none","#ffffff",12,false,false,false,"anchor",false,4],[0,0,90,30,"Button","#6C767D","none","#ffffff",12,false,false,true,"topButton",true,10],[0,30,90,30,"Button","#6C767D","none","#ffffff",12,false,false,true,null,true,10],[0,60,90,30,"Dropdown","#6C767D","none","#ffffff",12,true,false,true,"bottomButton",true,4],[73,72.5,10,5,"","#ffffff","none","inherit",12,false,false,false,"triangle",false,4]]],
 ["Card",9,250,350,[[0,0,250,350,"Card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":50,"wrap":true}],[0,0,250,180,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[20,290,120,40,"Go somewhere","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}]]],
 ["Card",10,250,190,[[0,0,250,190,"Card titleCard subtitleSome quick example text to build on the card title and make up the bulk of the card's content.","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":20,"bottom":20,"wrap":true}],[10,140,80,40,"Card link","none","none","#0085FC",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[100,140,100,40,"Another link","none","none","#0085FC",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}]]],
 ["Image",11,250,260,[[0,0,250,260,"Some quick example text to build on the card title and make up the bulk of the card's content.","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":20,"wrap":true}],[0,0,250,180,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}]]],
 ["List Group",12,200,120,[[0,0,200,120,"","none","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[0,0,80,30,"Cras justo odio","#FFFFFF","#DFDFDF","#333333",12,true,false,true,"topButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[0,30,80,30,"Dapibus ac facilisis in","#FFFFFF","#DFDFDF","#333333",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[0,60,80,30,"Vestibulum at eros","#FFFFFF","#DFDFDF","#333333",12,true,false,true,"bottomButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true}]]],
 ["List Group",13,200,120,[[0,0,200,120,"","none","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[0,0,80,30,"Featured","#F7F7F7","#DFDFDF","#333333",12,true,false,true,"topButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[0,30,80,30,"Cras justo odio","#FFFFFF","#DFDFDF","#333333",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[0,60,80,30,"Dapibus ac facilisis in","#FFFFFF","#DFDFDF","#333333",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[0,90,80,30,"Vestibulum at eros","#FFFFFF","#DFDFDF","#333333",12,true,false,true,"bottomButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true}]]],
 ["Card",14,250,450,[[0,0,250,450,"","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",false,20,{"vertical":"bottom","top":20,"bottom":130,"wrap":true}],[0,0,250,180,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[0,180,250,120,"Card titleSome quick example text to build on the card title and make up the bulk of the card's content.","none","none","#000000",14,true,false,false,null,true,20,{"vertical":"top","top":-10,"bottom":20,"wrap":true}],[0,300,250,30,"Cras justo odio","none","none","#000000",14,true,false,false,null,true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":true}],[0,330,250,30,"Dapibus ac facilisis in","#ffffff","#DFDFDF","#000000",14,true,false,false,"html=1",true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":true}],[0,810,80,40,"Vestibulum at eros', new mxGeometry(0, 0, 250, 30), inh + s + 'bottomButton;rSize=5;perimeter=none;fontSize=14;whiteSpace=wrap;resizeWidth=1;resizeHeight=0;align=left;spacing=10;');\n\t\t\t   \titem5.geometry.relative = true;\n\t\t\t   \titem5.geometry.offset = new mxPoint(0, 360);\n\t\t\t   \titem5.vertex = true;\n\t\t\t   \tbg.insert(item5);\n\t\t\t\t\n\t\t\t   \tvar button1 = new mxCell('Card link","none","none","#0085FC",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[100,400,100,40,"Another link","none","none","#0085FC",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}]]],
 ["Card with header and footer",15,800,190,[[0,0,800,190,"","#FFFFFF","#DFDFDF","#000000",12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[0,0,800,40,"Featured","#F7F7F7","#DFDFDF","#000000",14,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}],[0,40,800,120,"Special title treatmentWith supporting text below as a natural lead-in to additional content.","none","none","#000000",14,true,false,false,null,true,20,{"vertical":"top","top":-10,"bottom":20,"wrap":true}],[20,130,120,40,"Go somewhere","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}]]],
 ["Card with header and footer",16,800,120,[[0,0,800,120,"","#FFFFFF","#DFDFDF","#000000",12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[0,0,800,40,"Quote","#F7F7F7","#DFDFDF","#000000",14,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}],[0,40,800,80,"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.- Someone famous in Source Title","none","none","#000000",14,true,false,false,null,true,20,{"vertical":"top","top":-10,"bottom":20,"wrap":true}]]],
 ["Card with header and footer",17,800,230,[[0,0,800,230,"","#FFFFFF","#DFDFDF","#000000",12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[0,0,800,40,"Featured","#F7F7F7","#DFDFDF","#000000",14,false,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}],[0,40,800,120,"Special title treatmentWith supporting text below as a natural lead-in to additional content.","none","none","#000000",14,false,false,false,null,true,20,{"vertical":"top","top":-10,"bottom":20,"wrap":true}],[340,130,120,40,"Go somewhere","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[0,190,800,40,"2 days ago","#F7F7F7","#DFDFDF","#818181",14,false,false,true,"bottomButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}]]],
 ["Two cards",18,800,190,[[0,0,380,170,"Special title treatmentWith supporting text below as a natural lead-in to additional content.","#FFFFFF","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":20,"bottom":20,"wrap":true}],[20,110,120,40,"Go somewhere","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[420,0,380,170,"Special title treatmentWith supporting text below as a natural lead-in to additional content.","#FFFFFF","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":20,"bottom":20,"wrap":true}],[440,110,120,40,"Go somewhere","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}]]],
 ["Card navigation",19,800,200,[[0,0,800,200,"","#FFFFFF","#DFDFDF","#000000",12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[0,0,800,50,"","#F7F7F7","#DFDFDF","#000000",14,false,false,true,"topButton",false,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}],[10,10,80,40,"Active","#ffffff","#DFDFDF","#4B5259",14,false,false,true,"tabTop",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}],[95,10,50,40,"Link","none","none","#0085FC",14,false,false,true,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}],[150,10,60,40,"Disabled","none","none","#4B5259",14,false,false,true,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}],[0,50,800,120,"Special title treatmentWith supporting text below as a natural lead-in to additional content.","none","none","#212529",14,false,false,false,null,true,20,{"vertical":"top","top":-10,"bottom":20,"wrap":true}],[340,140,120,40,"Go somewhere","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}]]],
 ["Card navigation",20,800,210,[[0,0,800,210,"","#FFFFFF","#DFDFDF","#000000",12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}],[0,0,800,60,"","#F7F7F7","#DFDFDF","#000000",14,false,false,true,"topButton",false,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}],[10,10,80,40,"Active","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}],[95,10,50,40,"Link","none","none","#0085FC",14,false,false,true,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}],[150,10,60,40,"Disabled","none","none","#4B5259",14,false,false,true,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}],[0,60,800,120,"Special title treatmentWith supporting text below as a natural lead-in to additional content.","none","none","#212529",14,false,false,false,null,true,20,{"vertical":"top","top":-10,"bottom":20,"wrap":true}],[340,150,120,40,"Go somewhere","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}]]],
 ["Card",21,800,310,[[0,0,800,310,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.Last udated 3 mind ago","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":20,"wrap":true}],[0,0,800,180,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}]]],
 ["Card",22,800,310,[[0,0,800,310,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.Last udated 3 mind ago","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":20,"bottom":20,"wrap":true}],[0,130,800,180,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"bottomButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}]]],
 ["Card",23,800,280,[[0,0,800,280,"Card Image","#868E96","#2D3338","#ffffff",60,false,false,true,"rrect",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}],[0,0,800,120,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.Last updated 3 mins ago","none","none","#ffffff",14,true,false,false,null,true,20,{"vertical":"top","top":20,"bottom":20,"wrap":false}]]],
 ["Card",24,480,240,[[0,0,480,240,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.Last udated 3 mind ago","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,170,{"vertical":"top","top":20,"bottom":20,"wrap":true}],[0,0,170,240,"Image","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"leftButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true}]]],
 ["Primary card",25,250,180,[[0,0,250,180,"Primary card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#0085FC","#0071D5","#ffffff",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true}],[0,0,250,50,"Header","#0081F4","#0071D5","#ffffff",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}]]],
 ["Secondary card",26,250,180,[[0,0,250,180,"Secondary card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#6C767D","#5B646A","#ffffff",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true}],[0,0,250,50,"Header","#697279","#5B646A","#ffffff",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}]]],
 ["Success card",27,250,180,[[0,0,250,180,"Success card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#33A64C","#2B8D40","#ffffff",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true}],[0,0,250,50,"Header","#31A14A","#2B8D40","#ffffff",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}]]],
 ["Danger card",28,250,180,[[0,0,250,180,"Danger card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#DB2843","#BA2239","#ffffff",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true}],[0,0,250,50,"Header","#D42741","#BA2239","#ffffff",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}]]],
 ["Warning card",29,250,180,[[0,0,250,180,"Warning card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#FFBC26","#D89F20","#ffffff",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true}],[0,0,250,50,"Header","#F7B625","#D89F20","#ffffff",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}]]],
 ["Info card",30,250,180,[[0,0,250,180,"Info card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#1CA5B8","#188C9C","#ffffff",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true}],[0,0,250,50,"Header","#1BA0B2","#188C9C","#ffffff",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}]]],
 ["Light card",31,250,180,[[0,0,250,180,"Light card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#F8F9FA","#D2D3D4","#212529",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true}],[0,0,250,50,"Header","#F0F1F2","#D2D3D4","#212529",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}]]],
 ["Dark card",32,250,180,[[0,0,250,180,"Dark card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#343A40","#2C3136","#ffffff",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true}],[0,0,250,50,"Header","#32383E","#2C3136","#ffffff",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true}]]],
 ["Primary card",33,250,180,[[0,0,250,180,"Primary card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#ffffff","#0085FC","#0085FC",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,250,50,"Header","#F7F7F7","#0085FC","#212529",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Secondary card",34,250,180,[[0,0,250,180,"Secondary card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#ffffff","#6C767D","#6C767D",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,250,50,"Header","#F7F7F7","#6C767D","#6C767D",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Success card",35,250,180,[[0,0,250,180,"Success card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#ffffff","#33A64C","#33A64C",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,250,50,"Header","#F7F7F7","#33A64C","#6C767D",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Danger card",36,250,180,[[0,0,250,180,"Danger card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#ffffff","#DB2843","#DB2843",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,250,50,"Header","#F7F7F7","#DB2843","#6C767D",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Warning card",37,250,180,[[0,0,250,180,"Warning card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#ffffff","#FFBC26","#FFBC26",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,250,50,"Header","#F7F7F7","#FFBC26","#6C767D",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Info card",38,250,180,[[0,0,250,180,"Info card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#ffffff","#1CA5B8","#1CA5B8",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,250,50,"Header","#F7F7F7","#1CA5B8","#6C767D",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Light card",39,250,180,[[0,0,250,180,"Light card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#ffffff","#F8F9FA","#212529",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,250,50,"Header","#F7F7F7","#F8F9FA","#6C767D",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Dark card",40,250,180,[[0,0,250,180,"Dark card titleSome quick example text to build on the card title and make up the bulk of the card's content.","#ffffff","#6C767D","#212529",14,true,false,true,"rrect",true,20,{"vertical":"bottom","top":20,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,250,50,"Header","#F7F7F7","#6C767D","#6C767D",18,true,false,true,"topButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Card group",41,780,360,[[0,0,780,360,"","#ffffff","#DFDFDF",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,260,360,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.Last udated 3 mind ago","#ffffff","#DFDFDF","#000000",14,true,false,true,"leftButton",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,260,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,false,"corner_round_rect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":2}],[260,0,260,360,"Card titleThis card has supporting text below as a natural lead-in to additional content.Last udated 3 mind ago","#ffffff","#DFDFDF","#000000",14,true,false,false,null,true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[260,0,260,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[520,0,260,360,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.Last udated 3 mind ago","#ffffff","#DFDFDF","#000000",14,true,false,true,"rightButton",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[520,0,260,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,false,"corner_round_rect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":true,"flipV":false,"radius":2}]]],
 ["Card group",42,780,370,[[0,0,780,370,"","#ffffff","#DFDFDF",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,260,370,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.","#ffffff","#DFDFDF","#000000",14,true,false,true,"leftButton",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,260,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,false,"corner_round_rect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":2}],[0,320,260,50,"Last updated 3 mins ago","#F7F7F7","#DFDFDF","#6C767D",13,true,false,false,"corner_round_rect",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"direction":null,"flipH":false,"flipV":true,"radius":2}],[260,0,260,370,"Card titleThis card has supporting text below as a natural lead-in to additional content.","#ffffff","#DFDFDF","#000000",14,true,false,false,null,true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[260,0,260,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[260,320,260,50,"Last updated 3 mins ago","#F7F7F7","#DFDFDF","#6C767D",13,true,false,false,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[520,0,260,370,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.","#ffffff","#DFDFDF","#000000",14,true,false,true,"rightButton",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[520,0,260,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,false,"corner_round_rect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":true,"flipV":false,"radius":2}],[520,320,260,50,"Last updated 3 mins ago","#F7F7F7","#DFDFDF","#6C767D",13,true,false,false,"corner_round_rect",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"direction":null,"flipH":true,"flipV":true,"radius":2}]]],
 ["Card group",43,820,360,[[0,0,260,360,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.Last udated 3 mind ago","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,260,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[280,0,260,360,"Card titleThis card has supporting text below as a natural lead-in to additional content.Last udated 3 mind ago","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[280,0,260,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[560,0,260,360,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.Last udated 3 mind ago","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[560,0,260,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Card group",44,820,360,[[0,0,260,370,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,260,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,320,260,50,"Last updated 3 mins ago","#F7F7F7","#DFDFDF","#6C767D",13,true,false,true,"bottomButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[280,0,260,370,"Card titleThis card has supporting text below as a natural lead-in to additional content.","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[280,0,260,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[280,320,260,50,"Last updated 3 mins ago","#F7F7F7","#DFDFDF","#6C767D",13,true,false,true,"bottomButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[560,0,260,370,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[560,0,260,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[560,320,260,50,"Last updated 3 mins ago","#F7F7F7","#DFDFDF","#6C767D",13,true,false,true,"bottomButton",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Grid cards",45,760,600,[[0,0,370,290,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,370,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[390,0,370,290,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[390,0,370,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,310,370,270,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content.","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,310,370,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[390,310,370,290,"Card titleThis is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[390,310,370,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Card group",46,980,600,[[0,0,320,290,"Card title that wraps to a new lineThis is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,320,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,300,320,150,"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.- Someone famous in Source Title","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,30,{"vertical":"top","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[330,0,320,300,"Card titleThis card has supporting text below as a natural lead-in to additional content.Last updated 3 mins ago","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":160,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[330,0,320,160,"Image cap","#868E96","#DFDFDF","#DEE2E6",18,false,false,true,"topButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[330,310,320,130,"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.- Someone famous in Source Title","#0085FC","#DFDFDF","#FFFFFF",14,false,false,true,"rrect",true,10,{"vertical":"top","top":10,"bottom":10,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[330,450,320,130,"Card titleThis card has a regular title and short paragraphy of text below it.Last updated 3 mins ago","#ffffff","#DFDFDF","#000000",14,false,false,true,"rrect",true,10,{"vertical":"top","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[660,0,320,240,"Card image","#868E96","#DFDFDF","#DEE2E6",14,false,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[660,250,320,150,"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.- Someone famous in Source Title","#ffffff","#DFDFDF","#000000",14,false,false,true,"rrect",true,30,{"vertical":"top","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[660,410,320,160,"Card titleThis is another card with title and supporting text below it. This card has some additional content to make it slightly taller overall.Last updated 3 mins ago","#ffffff","#DFDFDF","#000000",14,true,false,true,"rrect",true,20,{"vertical":"top","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Carousel with controls",47,800,300,[[0,0,800,300,"First slide","#777777","none","#555555",40,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[750,143,7,14,"","#777777","#a0a0a0","#555555",12,false,false,false,"more",false,4,{"vertical":"top","top":0,"bottom":0,"wrap":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[43,143,7,14,"","#777777","#a0a0a0","#555555",12,false,false,false,"more",false,4,{"vertical":"top","top":0,"bottom":0,"wrap":false,"direction":null,"flipH":true,"flipV":false,"radius":5}]]],
 ["Carousel with indicators",48,800,300,[[0,0,800,300,"First slide","#777777","none","#555555",40,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[750,143,7,14,"","#777777","#a0a0a0","#555555",12,false,false,false,"more",false,4,{"vertical":"top","top":0,"bottom":0,"wrap":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[43,143,7,14,"","#777777","#a0a0a0","#555555",12,false,false,false,"more",false,4,{"vertical":"top","top":0,"bottom":0,"wrap":false,"direction":null,"flipH":true,"flipV":false,"radius":5}],[350,280,30,4,"","#ffffff","none","#555555",12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[385,280,30,4,"","#BBBBBB","none","#555555",12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[420,280,30,4,"","#BBBBBB","none","#555555",12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Carousel with captions",49,800,300,[[0,0,800,300,"First slide","#777777","none","#555555",40,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[750,143,7,14,"","#777777","#a0a0a0","#555555",12,false,false,false,"more",false,4,{"vertical":"top","top":0,"bottom":0,"wrap":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[43,143,7,14,"","#777777","#a0a0a0","#555555",12,false,false,false,"more",false,4,{"vertical":"top","top":0,"bottom":0,"wrap":false,"direction":null,"flipH":true,"flipV":false,"radius":5}],[350,280,30,4,"","#ffffff","none","#555555",12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[385,280,30,4,"","#BBBBBB","none","#555555",12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[420,280,30,4,"","#BBBBBB","none","#555555",12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,210,800,60,"First slide labelNulla vitae elit libero, a pharetra augue mollis interdum.","none","none","#FFFFFF",14,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Dropdown button",50,140,40,[[0,0,140,40,"Dropdown button","#6C767D","none","#ffffff",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[123,17.5,10,5,"","#ffffff","none","#ffffff",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"south","flipH":false,"flipV":false,"radius":5}]]],
 ["Dropdown button",51,170,153,[[0,0,140,40,"Dropdown button","#6C767D","none","#ffffff",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[123,17.5,10,5,"","#ffffff","none","#ffffff",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[0,43,170,110,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,43,60,10,"","#ffffff","#999999",null,12,false,false,false,null,false,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,53,60,30,"Action","#ffffff","#999999",null,14,true,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Dropdown button",52,170,153,[[0,0,80,40,"Primary","#006AC9","none","#ffffff",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[63,17.5,10,5,"","#ffffff","none","#ffffff",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[0,43,170,110,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,43,60,10,"","#ffffff","#999999",null,12,false,false,false,null,false,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,53,60,30,"Action","#ffffff","#999999",null,14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,83,60,10,"","#ffffff","#999999",null,12,false,false,false,"line",false,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Dropdown button",53,170,153,[[0,0,100,40,"Secondary","#6C767D","none","#ffffff",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[83,17.5,10,5,"","#ffffff","none","#ffffff",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[0,43,170,110,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,43,60,10,"","#ffffff","#999999",null,12,false,false,false,null,false,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,53,60,30,"Action","#ffffff","#999999",null,14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,83,60,10,"","#ffffff","#999999",null,12,false,false,false,"line",false,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Dropdown button",54,170,153,[[0,0,85,40,"Success","#33A64C","none","#ffffff",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[68,17.5,10,5,"","#ffffff","none","#ffffff",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[0,43,170,110,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,43,60,30,"Action","#ffffff","#999999",null,14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,73,60,10,"","#ffffff","#999999",null,12,false,false,false,"line",false,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Dropdown button",55,170,153,[[0,0,60,40,"Info","#1CA5B8","none","#ffffff",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[43,17.5,10,5,"","#ffffff","none","#ffffff",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[0,43,170,110,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,43,60,30,"Action","#ffffff","#999999",null,14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,73,60,10,"","#ffffff","#999999",null,12,false,false,false,"line",false,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Dropdown button",56,170,153,[[0,0,90,40,"Warning","#FFBC26","none","#000000",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[73,17.5,10,5,"","#000000","none","#000000",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[0,43,170,110,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,43,60,30,"Action","#ffffff","#999999",null,14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,73,60,10,"","#ffffff","#999999",null,12,false,false,false,"line",false,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Dropdown button",57,170,153,[[0,0,80,40,"Danger","#DB2843","none","#ffffff",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[63,17.5,10,5,"","#ffffff","none","#ffffff",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[0,43,170,110,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,43,60,30,"Action","#ffffff","#999999",null,14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,73,60,10,"","#ffffff","#999999",null,12,false,false,false,"line",false,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Dropup button",58,80,40,[[0,0,80,40,"Dropup","#6C767D","none","#ffffff",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[63,17.5,10,5,"","#ffffff","none","#ffffff",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"north","flipH":false,"flipV":false,"radius":5}]]],
 ["Dropup button",59,170,153,[[0,153,80,40,"Dropup","#6C767D","none","#ffffff",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[63,170.5,10,5,"","#ffffff","none","#ffffff",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,170,150,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,60,30,"Action","#ffffff","#999999",null,14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,30,60,10,"","#ffffff","#999999",null,12,false,false,false,"line",false,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["Dropright button",60,95,40,[[0,0,95,40,"Dropright","#6C767D","none","#ffffff",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[80,15,5,10,"","#ffffff","none","#ffffff",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["Dropright button",61,170,153,[[0,0,95,40,"Dropright","#6C767D","none","#ffffff",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[80,15,5,10,"","#ffffff","none","#ffffff",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[98,0,170,150,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[98,0,60,30,"Action","#ffffff","#999999",null,14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[98,30,60,10,"","#ffffff","#999999",null,12,false,false,false,"line",false,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["Dropleft button",62,85,40,[[0,0,85,40,"Dropleft","#6C767D","none","#ffffff",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[10,15,5,10,"","#ffffff","none","#ffffff",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["Dropleft button",63,170,153,[[173,0,85,40,"Dropleft","#6C767D","none","#ffffff",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[183,15,5,10,"","#ffffff","none","#ffffff",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,170,150,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,60,30,"Action","#ffffff","#999999",null,14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,30,60,10,"","#ffffff","#999999",null,12,false,false,false,"line",false,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["List with active item",64,170,110,[[0,0,170,110,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,60,30,"Regular link","#ffffff","#999999",null,14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,30,60,30,"Active link","#0085FC","#999999","#ffffff",14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["List with disabled item",65,170,110,[[0,0,170,110,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,60,30,"Regular link","#ffffff","#999999",null,14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,30,60,30,"Disabled link","#ffffff","#999999","#6C767D",14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}]]],
 ["Dropdown with right aligned menu",66,170,153,[[15,0,155,40,"Right-aligned menu","#6C767D","none","#ffffff",14,false,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[153,17.5,10,5,"","#ffffff","none","#ffffff",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,43,170,110,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,43,60,10,"","#ffffff","#999999",null,12,false,false,false,null,false,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,53,60,30,"Action","#ffffff","#999999",null,14,true,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["List with dropdown header",67,170,110,[[0,0,170,110,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,60,30,"Dropdown header","#ffffff","#999999","#757E85",12,true,true,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,30,60,30,"Action","#ffffff","#999999",null,14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["List with divider",68,170,110,[[0,0,170,110,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,60,30,"Action","#ffffff","#999999",null,14,true,false,false,null,true,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,30,60,10,"","#ffffff","#999999",null,12,false,false,false,"line",false,20,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["List with divider",69,220,345,[[0,0,220,345,"","#ffffff","#999999",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,10,220,40,"Email address","none","none",null,14,true,false,false,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[20,50,180,30,"email@example.com","none","#999999","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}],[0,90,220,40,"Password","none","none",null,14,true,false,false,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[20,130,180,30,"Password","none","#999999","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}],[20,180,10,10,"Remember me","#EDEDED","#999999","#000000",14,true,false,true,"rrect",true,5,{"vertical":"middle","top":-2,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":true}],[20,210,70,40,"Sign in","#0085FC","none","#FFFFFF",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,260,220,10,"","#ffffff","#999999",null,12,false,false,false,"line",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,275,220,60,"New around here? Sign upForgot password?","none","none",null,14,true,false,false,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["Form",70,800,500,[[0,0,260,40,"Email address","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,800,30,"","none","#999999","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}],[0,0,260,30,"We'll never share your email with anyone else.","none","none","#999999",12,true,false,false,null,true,2,{"vertical":"middle","top":2,"bottom":2,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,260,40,"Password","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,800,30,"","none","#999999","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}],[0,0,10,10,"Check me out","#EDEDED","#999999","#000000",14,true,false,true,"rrect",true,5,{"vertical":"middle","top":-2,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":true}],[0,0,70,40,"Sign in","#0085FC","none","#FFFFFF",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["Form controls",71,800,500,[[0,0,260,40,"Email address","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,800,30,"name@example.com","none","#999999","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}],[0,0,260,40,"Example select","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,800,30,"1","none","#999999","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}],[0,0,260,40,"Example multiple select","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,800,100,"","none","#999999","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}],[780,0,20,100,"","#F1F1F1","#999999","#6C767D",12,false,false,true,"rightButton",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[782,20,16,45,"","#C1C1C1","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[785,7.5,10,5,"","#C1C1C1","none",null,12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[785,87.5,10,5,"","#505050","none",null,12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,10,780,20,"1","none","none","#6C767D",14,true,false,false,null,true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}],[0,30,780,20,"2","none","none","#6C767D",14,true,false,false,null,true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}],[0,50,780,20,"3","none","none","#6C767D",14,true,false,false,null,true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}],[0,70,780,20,"4","none","none","#6C767D",14,true,false,false,null,true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}],[0,0,260,40,"Example textarea","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,800,90,"","none","#999999","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}]]],
 ["File input form",72,190,70,[[0,0,150,40,"Example file input","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,40,90,30,"Choose File","#FEFEFE","#AAAAAA",null,14,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[90,40,100,30,"No file chosen","none","none",null,14,true,false,false,null,true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["Large dropdown button",73,800,50,[[0,0,800,50,"Large select","#ffffff","#505050","#777777",18,true,false,true,"rrect",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[783,22.5,10,5,"","#495057","none","#777777",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["Default size dropdown button",74,800,40,[[0,0,800,40,"Default select","#ffffff","#505050","#777777",14,true,false,true,"rrect",true,17,{"vertical":"middle","top":17,"bottom":17,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[783,17.5,10,5,"","#495057","none","#777777",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["Small dropdown button",75,800,30,[[0,0,800,30,"Small select","#ffffff","#505050","#777777",12,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[783,12.5,10,5,"","#495057","none","#777777",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["Readonly plain text",76,800,90,[[0,0,150,40,"Email","none","none","#777777",14,true,false,false,null,true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[150,0,150,40,"email@example.com","none","none","#777777",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,50,150,40,"Password","none","none","#777777",14,true,false,false,null,true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[150,50,650,40,"","#ffffff","#999999","#777777",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["Readonly plain text",77,485,40,[[0,0,150,40,"email@example.com","none","none","#777777",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[150,0,200,40,"Password","#ffffff","#999999","#777777",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[360,0,125,40,"Confirm identity","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,14,{"vertical":"middle","top":14,"bottom":14,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}]]],
 ["Stacked checkboxes",78,150,30,[[0,0,10,10,"Default checkbox","#EDEDED",null,null,12,true,false,false,"checkbox2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":true,"muted":false,"checkedFill":"#0085FC","labelOutside":true}],[0,20,10,10,"Disabled checkbox","#EDEDED",null,"#6C767D",12,true,false,false,"checkbox2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":true,"checkedFill":"#0085FC","labelOutside":true}]]],
 ["Stacked radio buttons",79,150,50,[[0,0,10,10,"Default radio","#EDEDED",null,null,12,true,false,false,"radioButton2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":true,"muted":false,"checkedFill":"#0085FC","labelOutside":true}],[0,20,10,10,"Second default radio","#EDEDED",null,null,12,true,false,false,"radioButton2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":false,"checkedFill":"#0085FC","labelOutside":true}],[0,40,10,10,"Disabled radio","#EDEDED",null,"#6C767D",12,true,false,false,"radioButton2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":true,"checkedFill":"#0085FC","labelOutside":true}]]],
 ["Inline checkboxes",80,150,10,[[0,0,10,10,"1","#EDEDED",null,null,12,true,false,false,"checkbox2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":false,"checkedFill":"#0085FC","labelOutside":true}],[50,0,10,10,"2","#EDEDED",null,null,12,true,false,false,"checkbox2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":false,"checkedFill":"#0085FC","labelOutside":true}],[100,0,10,10,"(disabled)","#EDEDED","#D0D0D0","#6C767D",12,true,false,false,"checkbox2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":true,"checkedFill":"#0085FC","labelOutside":true}]]],
 ["Inline radio buttons",81,150,10,[[0,0,10,10,"1","#EDEDED",null,null,12,true,false,false,"radioButton2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":false,"checkedFill":"#0085FC","labelOutside":true}],[50,0,10,10,"2","#EDEDED",null,null,12,true,false,false,"radioButton2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":false,"checkedFill":"#0085FC","labelOutside":true}],[100,0,10,10,"(disabled)","#EDEDED","#D0D0D0","#6C767D",12,true,false,false,"radioButton2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":true,"checkedFill":"#0085FC","labelOutside":true}]]],
 ["Form groups",82,800,150,[[0,0,260,40,"Example label","none","none","#212529",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,800,30,"Example input placeholder","none","#999999","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}],[0,0,260,40,"Another label","none","none","#212529",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false}],[0,0,800,30,"Another input placeholder","none","#999999","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false}]]],
 ["Form grid",83,800,30,[[0,0,390,30,"First name","none","#999999","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[410,0,390,30,"Last name","none","#999999","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Grid layout",84,800,360,[[0,0,400,30,"Email","none","none","#212529",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,30,395,30,"","none","#999999","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[400,0,400,30,"Password","none","none","#212529",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[405,30,395,30,"","none","#999999","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,70,390,30,"Address","none","none","#212529",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,100,800,30,"1234 Main St","none","#999999","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,140,390,30,"Address 2","none","none","#212529",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,170,800,30,"Apartment, studio or floor","none","#999999","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,210,390,30,"City","none","none","#212529",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,240,390,30,"","none","#999999","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[410,210,220,30,"State","none","none","#212529",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[410,240,270,30,"Choose...","none","#999999","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[663,252.5,10,5,"","#212529","none","#6C767D",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[700,210,100,30,"Zip","none","none","#212529",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[700,240,100,30,"","none","#999999","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,290,10,10,"Check me out","#EDEDED","#999999","#212529",12,true,false,false,"checkbox2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":false,"checkedFill":"#0085FC","labelOutside":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,320,70,40,"Sign in","#0085FC","none","#FFFFFF",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Horizontal form",85,800,200,[[0,0,200,30,"Email","none","none","#212529",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[200,0,600,30,"","none","#999999","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,40,200,30,"Password","none","none","#212529",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[200,40,600,30,"","none","#999999","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,80,200,30,"Radios","none","none","#212529",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[200,90,10,10,"First radio","#EDEDED","#666666","#212529",12,true,false,false,"radioButton2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":true,"muted":false,"checkedFill":"#0085FC","labelOutside":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[200,110,10,10,"Second radio","#EDEDED","#666666","#212529",12,true,false,false,"radioButton2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":false,"checkedFill":"#0085FC","labelOutside":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[200,130,10,10,"Third disabled radio","#EDEDED","#D2D2D2","#7D868C",12,true,false,false,"radioButton2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":false,"checkedFill":"#0085FC","labelOutside":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,160,200,30,"Checkbox","none","none","#212529",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[200,170,10,10,"Example checkbox","#EDEDED","#666666","#212529",12,true,false,false,"checkbox2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":true,"muted":false,"checkedFill":"#0085FC","labelOutside":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,200,70,40,"Sign in","#0085FC","none","#FFFFFF",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Horizontal form label sizing",86,800,110,[[0,0,200,20,"Email","none","none","#212529",12,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[200,0,600,20,"col-form-label-sm","none","#999999","#6C767D",12,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,35,200,30,"Email","none","none","#212529",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[200,35,600,30,"col-form-label","none","#999999","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,80,200,40,"Email","none","none","#212529",16,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[200,80,600,40,"col-form-label-lg","none","#999999","#6C767D",16,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Inline form",87,590,30,[[0,0,200,30,"Jane Doe","#ffffff","#999999","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[210,0,200,30,"Username","#ffffff","#999999","#6C767D",14,true,false,true,"rrect",true,50,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[210,0,40,30,"@","#f0f0f0","#999999","#6C767D",12,false,false,true,"leftButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[420,10,10,10,"Remember me","#EDEDED","#A6A6A6",null,12,true,false,false,"checkbox2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":false,"checkedFill":"#0085FC","labelOutside":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[530,0,60,30,"Submit","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Inline form",88,340,30,[[0,0,100,30,"Choose...","#ffffff","#999999","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[83,16,7,3,"","#343A40","none","#6C767D",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[83,11,7,3,"","#343A40","none","#6C767D",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"north","flipH":false,"flipV":false,"radius":5}],[110,10,10,10,"Remember my preference","#EDEDED","#A6A6A6",null,12,true,false,false,"checkbox2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":false,"checkedFill":"#0085FC","labelOutside":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[280,0,60,30,"Submit","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Help text",89,800,100,[[0,0,260,40,"Password","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,40,800,30,"","none","#999999","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,70,260,30,"Your password must be 8-20 characters long, contain letters and numbers and must not contain spaces, special characters or emoji.","none","none","#999999",12,true,false,false,null,true,2,{"vertical":"middle","top":2,"bottom":2,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Help text",90,460,40,[[0,0,70,40,"Password","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[80,0,200,40,"","none","#999999","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[290,0,170,40,"Must be 8-20 characters long.","none","none","#999999",12,true,false,false,null,true,2,{"vertical":"middle","top":2,"bottom":2,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Help text",91,800,240,[[0,0,100,30,"Disabled input","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,30,800,40,"Disabled input","#E9ECEF","#CED4DA","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,80,100,30,"Disabled select menu","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,110,800,40,"Disabled select","#E9ECEF","#CED4DA","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[783,131,7,3,"","#343A40","none","#6C767D",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[0,170,10,10,"Can't check this","#EDEDED","#A6A6A6","#6C767D",12,true,false,false,"checkbox2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":true,"checkedFill":"#0085FC","labelOutside":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,200,70,40,"Submit","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Help text",92,800,240,[[0,0,100,30,"First name","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,30,260,40,"Mark","#ffffff","#CED4DA","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[270,0,100,30,"Last name","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[270,30,260,40,"Otto","#ffffff","#CED4DA","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[540,0,100,30,"Username","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[540,30,260,40,"","#ffffff","#CED4DA","#6C767D",14,true,false,true,"rrect",false,50,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[540,30,40,40,"@","#f0f0f0","#CED4DA","#495057",12,false,false,true,"leftButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,80,100,30,"City","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,110,390,40,"","#ffffff","#CED4DA","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[400,80,100,30,"State","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[400,110,200,40,"Choose...","#ffffff","#CED4DA","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[583,131,7,3,"","#343A40","none","#6C767D",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[583,126,7,3,"","#343A40","none","#6C767D",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"north","flipH":false,"flipV":false,"radius":5}],[610,80,190,30,"Zip","none","none",null,14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[610,110,190,40,"","#ffffff","#CED4DA","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,170,10,10,"Agree to term and conditions","#EDEDED","#A6A6A6",null,12,true,false,false,"checkbox2",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":false,"checkedFill":"#0085FC","labelOutside":true,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,200,120,40,"Submit form","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Select menu",93,800,40,[[0,0,800,40,"Open this select menu","#ffffff","#CED4DA","#6C767D",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[783,21,7,3,"","#343A40","none","#6C767D",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[783,16,7,3,"","#343A40","none","#6C767D",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"north","flipH":false,"flipV":false,"radius":5}]]],
 ["Form controls",94,800,100,[[0,0,800,100,"","none","#999999","#6C767D",14,true,false,true,"rrect",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[780,0,20,100,"","#F1F1F1","#999999","#6C767D",12,false,false,true,"rightButton",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[782,20,16,45,"","#C1C1C1","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[785,7.5,10,5,"","#C1C1C1","none",null,12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"north","flipH":false,"flipV":false,"radius":5}],[785,87.5,10,5,"","#505050","none",null,12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[10,10,760,20,"Open this select menu","#C8C8C8","none","#323232",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[10,30,760,20,"One","none","none","#495057",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[10,50,760,20,"Two","none","none","#495057",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[10,70,760,20,"Three","none","none","#495057",14,true,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["File browser",95,800,30,[[0,0,800,30,"Choose file","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",true,0,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[730,0,70,30,"Browse","#E9ECEF","#CED4DA","#7D868C",14,false,false,true,"rightButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Basic input group",96,800,330,[[0,0,800,40,"Username","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",true,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,40,40,"@","#E9ECEF","#CED4DA","#7D868C",14,false,false,true,"leftButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,60,800,40,"Recipient's username","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",true,0,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[680,60,120,40,"@example.com","#E9ECEF","#CED4DA","#7D868C",14,false,false,true,"rightButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,110,200,30,"Your vanity URL","none","none","#212529",14,true,false,true,"rrect",true,0,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,140,800,40,"","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",false,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,140,190,40,"http://example.com/users/","#E9ECEF","#CED4DA","#7D868C",14,false,false,true,"leftButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,200,800,40,"","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",false,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,200,40,40,"$","#E9ECEF","#CED4DA","#7D868C",14,false,false,true,"leftButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[760,200,40,40,".00","#E9ECEF","#CED4DA","#7D868C",14,false,false,true,"rightButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,260,800,70,"","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",false,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,260,100,70,"With textarea","#E9ECEF","#CED4DA","#7D868C",14,false,false,true,"leftButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Input groupwith checkbox",97,800,40,[[0,0,800,40,"","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",false,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,40,40,"","#E9ECEF","#CED4DA","#7D868C",14,false,false,true,"leftButton",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[15,15,10,10,"","#EDEDED","#A6A6A6","inherit",12,true,false,false,"checkbox2",false,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":false,"checkedFill":"#0085FC","labelOutside":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Input group with radio button",98,800,40,[[0,0,800,40,"","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",false,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,40,40,"","#E9ECEF","#CED4DA","#7D868C",14,false,false,true,"leftButton",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[15,15,10,10,"","#EDEDED","#A6A6A6","inherit",12,true,false,false,"radioButton2",false,5,{"vertical":"middle","top":5,"bottom":5,"wrap":false,"checked":false,"muted":false,"checkedFill":"#0085FC","labelOutside":true,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Multiple input",99,800,40,[[0,0,800,40,"","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",false,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,140,40,"First and last name","#E9ECEF","#CED4DA","#7D868C",14,false,false,true,"leftButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[430,0,370,40,"","none","#CED4DA","#7D868C",14,false,false,true,"rightButton",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Multiple addons",100,800,40,[[0,0,800,40,"","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",false,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,40,40,"$","#E9ECEF","#CED4DA","#7D868C",14,false,false,true,"leftButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[40,0,60,40,"0.00","#E9ECEF","#CED4DA","#7D868C",14,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Multiple addons",101,800,40,[[0,0,800,40,"","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",false,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[700,0,40,40,"$","#E9ECEF","#CED4DA","#7D868C",14,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[740,0,60,40,"0.00","#E9ECEF","#CED4DA","#7D868C",14,false,false,true,"rightButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Button addon",102,800,40,[[0,0,800,40,"","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",false,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,70,40,"Button","#FFFFFF","#6C757D","#7D868C",14,false,false,true,"leftButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Button addon right",103,800,40,[[0,0,800,40,"Recipient's username","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",true,0,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[730,0,70,40,"Button","#FFFFFF","#6C757D","#7D868C",14,false,false,true,"rightButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Two button addon",104,800,40,[[0,0,800,40,"","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",false,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,70,40,"Button","#FFFFFF","#6C757D","#7D868C",14,false,false,true,"leftButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[70,0,70,40,"Button","#FFFFFF","#6C757D","#7D868C",14,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Two button addon right",105,800,40,[[0,0,800,40,"Recipient's username","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",true,0,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[730,0,70,40,"Button","#FFFFFF","#6C757D","#7D868C",14,false,false,true,"rightButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[660,0,70,40,"Button","#FFFFFF","#6C757D","#7D868C",14,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Button with dropdown",106,800,40,[[0,0,800,40,"","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",false,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,120,40,"Dropdown...","#FFFFFF","#6C757D","#7D868C",14,true,false,true,"leftButton",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[103,17.5,10,5,"","#6C767D","none","inherit",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}]]],
 ["Button with dropdown right",107,800,40,[[0,0,800,40,"","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",false,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[680,0,120,40,"Dropdown...","#FFFFFF","#6C757D","#7D868C",14,true,false,true,"rightButton",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[783,17.5,10,5,"","#6C767D","none","inherit",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}]]],
 ["Segmented button addon",108,800,40,[[0,0,800,40,"","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",false,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,70,40,"Action","#FFFFFF","#6C757D","#7D868C",14,true,false,true,"leftButton",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[70,0,30,40,"","#FFFFFF","#6C757D","#7D868C",14,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[80,17.5,10,5,"","#6C767D","none","inherit",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}]]],
 ["Segmented button addon",109,800,40,[[0,0,800,40,"","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",false,40,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[770,0,30,40,"","#FFFFFF","#6C757D","#7D868C",14,true,false,true,"rightButton",false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[780,17.5,10,5,"","#6C767D","none","inherit",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[700,0,70,40,"Action","#FFFFFF","#6C757D","#7D868C",14,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Custom input group",110,800,40,[[0,0,800,40,"Choose...","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",true,80,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[783,21,7,3,"","#343A40","none","#7D868C",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[783,16,7,3,"","#343A40","none","#7D868C",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"north","flipH":false,"flipV":false,"radius":5}],[0,0,80,40,"Options","#E9ECEF","#CED4DA","#7D868C",14,true,false,true,"leftButton",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Custom input group",111,800,40,[[0,0,800,40,"Choose...","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[703,21,7,3,"","#343A40","none","#7D868C",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[703,16,7,3,"","#343A40","none","#7D868C",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"north","flipH":false,"flipV":false,"radius":5}],[720,0,80,40,"Options","#E9ECEF","#CED4DA","#7D868C",14,true,false,true,"rightButton",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Custom input group",112,800,40,[[0,0,800,40,"Choose...","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",true,80,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[783,21,7,3,"","#343A40","none","#7D868C",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[783,16,7,3,"","#343A40","none","#7D868C",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"north","flipH":false,"flipV":false,"radius":5}],[0,0,80,40,"Button","#ffffff","#6C757D","#7D868C",14,true,false,true,"leftButton",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Custom input group",113,800,40,[[0,0,800,40,"Choose...","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[703,21,7,3,"","#343A40","none","#7D868C",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[703,16,7,3,"","#343A40","none","#7D868C",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"north","flipH":false,"flipV":false,"radius":5}],[720,0,80,40,"Button","#ffffff","#6C757D","#7D868C",14,true,false,true,"rightButton",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Custom input group",114,800,40,[[0,0,800,40,"Choose file","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",true,80,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,80,40,"Upload","#E9ECEF","#CED4DA","#7D868C",14,true,false,true,"leftButton",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[720,0,80,40,"Browse","#E9ECEF","#CED4DA","#7D868C",14,true,false,true,"rightButton",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Custom input group",115,800,40,[[0,0,800,40,"Choose file","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[720,0,80,40,"Upload","#E9ECEF","#CED4DA","#7D868C",14,true,false,true,"rightButton",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[640,0,80,40,"Browse","#E9ECEF","#CED4DA","#7D868C",14,true,false,false,null,true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Custom input group",116,800,40,[[0,0,800,40,"Choose file","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",true,80,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,80,40,"Button","#ffffff","#6C757D","#7D868C",14,true,false,true,"leftButton",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[720,0,80,40,"Browse","#E9ECEF","#CED4DA","#7D868C",14,true,false,true,"rightButton",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Custom input group",117,800,40,[[0,0,800,40,"Choose file","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[640,0,80,40,"Browse","#E9ECEF","#CED4DA","#7D868C",14,true,false,true,null,true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[720,0,80,40,"Button","#ffffff","#6C757D","#7D868C",14,true,false,true,"rightButton",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Jumbotron",118,800,300,[[0,0,800,300,"Hello, world!This is a simple hero unit, a simple jumbotron-style component for calling extra attention to featured content or information.","#E9ECEF","none","#474E4F",14,true,false,true,"rrect",true,15,{"vertical":"top","top":40,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[15,150,770,10,"It uses utility classes for typography and spacing to space content out within the larger container.","#E9ECEF","#CED4DA","#474E4F",14,true,false,true,"line",true,2,{"vertical":"top","top":10,"bottom":2,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[15,220,100,40,"Learn more","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Fluid jumbotron",119,800,220,[[0,0,800,220,"Fluid jumbotronThis is a modified jumbotron that occupies the entire horizontal space of its parent.","#E9ECEF","none","#474E4F",14,true,false,true,"rrect",true,15,{"vertical":"top","top":40,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["List Group",120,200,120,[[0,0,200,120,"","none","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,80,30,"Cras justo odio","#FFFFFF","#DFDFDF","#000000",12,true,false,true,"topButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,30,80,30,"Dapibus ac facilisis in","#FFFFFF","#DFDFDF","#000000",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,60,80,30,"Vestibulum at eros","#FFFFFF","#DFDFDF","#000000",12,true,false,true,"bottomButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["List group with active item",121,200,120,[[0,0,200,120,"","none","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,80,30,"Cras justo odio","#0085FC","none","#ffffff",12,true,false,true,"topButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,30,80,30,"Dapibus ac facilisis in","#FFFFFF","#DFDFDF","#000000",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,60,80,30,"Vestibulum at eros","#FFFFFF","#DFDFDF","#000000",12,true,false,true,"bottomButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["List group with disabled item",122,200,120,[[0,0,200,120,"","none","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,80,30,"Cras justo odio","#ffffff","#DFDFDF","#6C767D",12,true,false,true,"topButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,30,80,30,"Dapibus ac facilisis in","#FFFFFF","#DFDFDF","#000000",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,60,80,30,"Vestibulum at eros","#FFFFFF","#DFDFDF","#000000",12,true,false,true,"bottomButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["List group flush",123,200,120,[[0,0,200,120,"","none","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,80,30,"Cras justo odio","none","none","#000000",12,true,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,30,80,30,"Dapibus ac facilisis in","none","#DFDFDF","#000000",12,true,false,true,"rect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,60,80,30,"Vestibulum at eros","none","none","#000000",12,true,false,true,"bottomButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["List Group, horizontal",124,360,30,[[0,0,360,30,"","#ffffff","#DFDFDF","#212529",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,110,30,"Cras justo odio","#ffffff","#DFDFDF","#212529",12,false,false,true,"leftButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[110,0,140,30,"Dapibus ac facilis in","#ffffff","#DFDFDF","#212529",12,false,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[250,0,110,30,"Morbi leo risus","#ffffff","#DFDFDF","#212529",12,false,false,true,"rightButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["List Group",125,250,30,[[0,0,250,30,"","none","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,250,30,"Dapibus ac facilisis in","#FFFFFF","#DFDFDF","#000000",12,true,false,true,"topButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,30,250,30,"A simple primary list group item","#B8DCFE","#A1C0DE","#004583",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,60,250,30,"A simple secondary list group item","#D6D8DB","#BBBDC0","#383D41",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,90,250,30,"A simple success list group item","#C4E6CC","#ABC9B2","#ABC9B2",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,120,250,30,"A simple danger list group item","#F4C5CB","#D5ACB2","#711623",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,150,250,30,"A simple warning list group item","#FFECBC","#DFCEA4","#856110",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,180,250,30,"A simple info list group item","#BFE6EB","#A7C9CE","#0E5560",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,210,250,30,"A simple light list group item","#FDFDFE","#DDDDDE","#818182",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,240,250,30,"A simple dark list group item","#C6C8CA","#ADAFB1","#1B1E21",12,true,false,true,"bottomButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["List group with badges",126,300,120,[[0,0,300,120,"","none","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,120,40,"Cras justo odio","#FFFFFF","#DFDFDF","#000000",12,true,false,true,"topButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[80,12,25,16,"14","#0085FC","none","#ffffff",12,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":8}],[0,40,120,40,"Dapibus ac facilisis in","#FFFFFF","#DFDFDF","#000000",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[82,52,20,16,"2","#0085FC","none","#ffffff",12,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":8}],[0,80,120,40,"Morbi leo risus","#FFFFFF","#DFDFDF","#000000",12,true,false,true,"bottomButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[82,92,20,16,"1","#0085FC","none","#ffffff",12,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":8}]]],
 ["Custom content",127,300,300,[[0,0,300,300,"","none","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,300,100,"List group item headingDonec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius blandit.Donec id elit mi porta.","#0085FC","#0085FC","#ffffff",12,true,false,true,"topButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[210,0,90,40,"3 days ago","none","none","#ffffff",11,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,100,300,100,"List group item headingDonec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius blandit.Donec id elit mi porta.","#ffffff","#DFDFDF","#495057",12,true,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[210,100,90,40,"3 days ago","none","none","#6C767D",11,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,200,300,100,"List group item headingDonec id elit non mi porta gravida at eget metus. Maecenas sed diam eget risus varius blandit.Donec id elit mi porta.","#ffffff","#DFDFDF","#495057",12,true,false,true,"bottomButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[210,200,90,40,"3 days ago","none","none","#6C767D",11,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["List group",128,800,120,[[0,0,200,120,"","none","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,80,30,"Home","#0085FC","none","#ffffff",12,true,false,true,"topButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,30,80,30,"Profile","#FFFFFF","#DFDFDF","#000000",12,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,60,80,30,"Settings","#FFFFFF","#DFDFDF","#000000",12,true,false,true,"bottomButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[220,0,580,100,"Velit aute mollit ipsum ad dolor consectetur nulla officia culpa adipisicing exercitation fugiat tempor. Voluptate deserunt sit sunt nisi aliqua fugiat proident ea ut. Mollit voluptate reprehenderit occaecat nisi ad non minim tempor sunt voluptate consectetur exercitation id ut nulla. Ea et fugiat aliquip nostrud sunt incididunt consectetur culpa aliquip eiusmod dolor. Anim ad Lorem aliqua in cupidatat nisi enim eu nostrud do aliquip veniam minim.","none","none","#000000",14,true,false,false,null,true,2,{"vertical":"top","top":2,"bottom":2,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Media object",129,800,90,[[0,0,64,64,"64x64","#868E96","none","#DEE2E6",12,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[74,0,726,90,"Media headingCras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.","none","none","#000000",14,true,false,false,null,true,2,{"vertical":"top","top":2,"bottom":2,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Nested media object",130,800,180,[[0,0,64,64,"64x64","#868E96","none","#DEE2E6",12,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[74,0,726,90,"Media headingCras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.","none","none","#000000",14,true,false,false,null,true,2,{"vertical":"top","top":2,"bottom":2,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[74,90,64,64,"64x64","#868E96","none","#DEE2E6",12,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[148,90,652,90,"Media headingCras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.","none","none","#000000",14,true,false,false,null,true,2,{"vertical":"top","top":2,"bottom":2,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Top-aligned media",131,800,150,[[0,0,64,64,"64x64","#868E96","none","#DEE2E6",12,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[74,0,726,150,"Top-aligned mediaCras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.Donec sed odio dui. Nullam quis risus eget urna mollis ornare vel eu leo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.","none","none","#000000",14,true,false,false,null,true,2,{"vertical":"top","top":2,"bottom":2,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Center-aligned media",132,800,150,[[0,43,64,64,"64x64","#868E96","none","#DEE2E6",12,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[74,0,726,150,"Center-aligned mediaCras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.Donec sed odio dui. Nullam quis risus eget urna mollis ornare vel eu leo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.","none","none","#000000",14,true,false,false,null,true,2,{"vertical":"top","top":2,"bottom":2,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Bottom-aligned media",133,800,150,[[0,86,64,64,"64x64","#868E96","none","#DEE2E6",12,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[74,0,726,150,"Bottom-aligned mediaCras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.Donec sed odio dui. Nullam quis risus eget urna mollis ornare vel eu leo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.","none","none","#000000",14,true,false,false,null,true,2,{"vertical":"top","top":2,"bottom":2,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Media object",134,800,90,[[736,0,64,64,"64x64","#868E96","none","#DEE2E6",12,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,726,90,"Media objectCras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.","none","none","#000000",14,true,false,false,null,true,2,{"vertical":"top","top":2,"bottom":2,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Media list",135,800,290,[[0,0,64,64,"64x64","#868E96","none","#DEE2E6",12,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[74,0,726,90,"List-based media objectCras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.","none","none","#000000",14,true,false,false,null,true,2,{"vertical":"top","top":2,"bottom":2,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,100,64,64,"64x64","#868E96","none","#DEE2E6",12,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[74,100,726,90,"List-based media objectCras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.","none","none","#000000",14,true,false,false,null,true,2,{"vertical":"top","top":2,"bottom":2,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,200,64,64,"64x64","#868E96","none","#DEE2E6",12,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[74,200,726,90,"List-based media objectCras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.","none","none","#000000",14,true,false,false,null,true,2,{"vertical":"top","top":2,"bottom":2,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Modal title",136,400,200,[[0,0,400,200,"Modal title","#ffffff","#C8C8C8",null,18,true,false,true,"rrect",true,15,{"vertical":"top","top":-5,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,50,400,10,"","#ffffff","#dddddd",null,12,false,false,false,"line",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[376,20,8,8,"","#ffffff","#868686",null,12,false,false,false,"x",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,60,400,40,"Modal body text goes here.","none","none",null,13,true,false,false,null,true,10,{"vertical":"top","top":10,"bottom":10,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,120,400,10,"","#ffffff","#dddddd",null,12,false,false,false,"line",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[270,140,110,40,"Save changes","#0085FC","none","#FFFFFF",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[180,140,70,40,"Close","#6C757D","none","#FFFFFF",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Modal title",137,400,510,[[0,0,400,510,"Modal title","#ffffff","#C8C8C8",null,18,true,false,true,"rrect",true,15,{"vertical":"top","top":-5,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,50,400,10,"","#ffffff","#dddddd",null,12,false,false,false,"line",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[376,20,8,8,"","#ffffff","#868686",null,12,false,false,false,"x",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,60,400,350,"Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui. Donec ullamcorper nulla non metus auctor fringilla.Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.","none","none",null,14,true,false,false,null,true,10,{"vertical":"top","top":10,"bottom":10,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,420,410,10,"","#ffffff","#dddddd",null,12,false,false,false,"line",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[270,450,110,40,"Save changes","#0085FC","none","#FFFFFF",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[180,450,70,40,"Close","#6C757D","none","#FFFFFF",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Modal title",138,400,340,[[0,0,400,340,"Modal title","#ffffff","#C8C8C8",null,18,true,false,true,"rrect",true,15,{"vertical":"top","top":-5,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,50,400,10,"","#ffffff","#dddddd",null,12,false,false,false,"line",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[376,20,8,8,"","#ffffff","#868686",null,12,false,false,false,"x",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,60,400,50,"Popover in a modal","none","none",null,18,true,false,false,null,true,10,{"vertical":"top","top":10,"bottom":10,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,110,70,40,"This is a","none","none",null,14,false,false,false,null,true,2,{"vertical":"middle","top":2,"bottom":2,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[70,110,70,40,"button","#6C757D","none","#FFFFFF",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[140,110,200,40,"in a modal dialog.","none","none",null,14,true,false,false,null,true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,160,400,10,"","#ffffff","#dddddd",null,12,false,false,false,"line",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,170,400,40,"Tooltips in a modal","none","none",null,18,true,false,false,null,true,10,{"vertical":"top","top":10,"bottom":10,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,210,400,40,"This link and another link are in a modal dialog.","none","none",null,14,true,false,false,null,true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,260,400,10,"","#ffffff","#dddddd",null,12,false,false,false,"line",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[270,280,110,40,"Save changes","#0085FC","none","#FFFFFF",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[180,280,70,40,"Close","#6C757D","none","#FFFFFF",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Modal conent",139,400,370,[[0,0,400,370,"New message to @mdo","#ffffff","#C8C8C8",null,18,true,false,true,"rrect",true,15,{"vertical":"top","top":-5,"bottom":15,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,50,400,10,"","#ffffff","#dddddd",null,12,false,false,false,"line",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[376,20,8,8,"","#ffffff","#868686",null,12,false,false,false,"x",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,60,400,40,"Recipient:","none","none",null,14,true,false,false,null,true,10,{"vertical":"top","top":10,"bottom":10,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[10,100,380,40,"@mdo","none","#CED4DA",null,14,true,false,true,"rrect",true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,160,400,40,"Message:","none","none",null,14,true,false,false,null,true,10,{"vertical":"top","top":10,"bottom":10,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[10,200,380,70,"","none","#CED4DA",null,14,true,false,true,"rrect",false,10,{"vertical":"middle","top":10,"bottom":10,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,290,400,10,"","#ffffff","#dddddd",null,12,false,false,false,"line",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[270,310,110,40,"Save changes","#0085FC","none","#FFFFFF",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[180,310,70,40,"Close","#6C757D","none","#FFFFFF",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Horizontal navigation",140,180,30,[[0,0,180,30,"","none","none","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,80,30,"Active","none","none","#0085FC",14,false,false,true,"leftButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[80,0,60,30,"Link","none","none","#0085FC",14,false,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[140,0,80,30,"Disabled","none","none","#7D868C",14,false,false,true,"rightButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Vertical navigation",141,80,200,[[0,0,80,200,"","none","none","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,80,40,"Active","none","none","#0085FC",14,true,false,true,"leftButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,40,60,40,"Link","none","none","#0085FC",14,true,false,true,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,80,80,40,"Disabled","none","none","#7D868C",14,true,false,true,"rightButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Tabs",142,780,45,[[0,0,80,40,"Active","#ffffff","#DFDFDF","#4B5259",14,false,false,true,"tabTop",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[85,0,50,40,"Link","none","none","#0085FC",14,false,false,true,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[145,0,50,40,"Link","none","none","#0085FC",14,false,false,true,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[200,0,60,40,"Disabled","none","none","#4B5259",14,false,false,true,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[80,35,700,10,"",null,"#dddddd",null,12,false,false,false,"line",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navigation pills",143,180,40,[[0,0,180,40,"","none","none","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,70,40,"Active","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[70,0,60,40,"Link","none","none","#0085FC",14,false,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[130,0,80,40,"Disabled","none","none","#7D868C",14,false,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Tabs with dropdown",144,780,45,[[0,0,80,40,"Active","#ffffff","#DFDFDF","#4B5259",14,false,false,true,"tabTop",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[85,0,100,40,"Dropdown","none","none","#0085FC",14,false,false,true,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[168,17.5,10,5,"","#0085FC","none","#0085FC",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[195,0,50,40,"Link","none","none","#0085FC",14,false,false,true,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[250,0,60,40,"Disabled","none","none","#4B5259",14,false,false,true,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[80,35,700,10,"",null,"#dddddd",null,12,false,false,false,"line",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navigation pills with dropdown",145,180,40,[[0,0,180,40,"","none","none","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,70,40,"Active","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[70,0,110,40,"Dropdown","none","none","#0085FC",14,false,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[163,17.5,10,5,"","#0085FC","none","inherit",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[180,0,60,40,"Link","none","none","#0085FC",14,false,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[240,0,80,40,"Disabled","none","none","#7D868C",14,false,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Tabs with description",146,780,135,[[0,0,80,40,"Home","#ffffff","#DFDFDF","#4B5259",14,false,false,true,"tabTop",true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[85,0,50,40,"Profile","none","none","#0085FC",14,false,false,true,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[145,0,50,40,"Contact","none","none","#0085FC",14,false,false,true,null,true,20,{"vertical":"middle","top":20,"bottom":20,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[80,35,700,10,"",null,"#dddddd",null,12,false,false,false,"line",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,55,780,80,"Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.","none","none",null,14,true,false,false,null,true,4,{"vertical":"top","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navigation pills with description",147,780,135,[[0,0,180,40,"","none","none","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,60,40,"Home","#0085FC","none","#ffffff",14,false,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[60,0,70,40,"Profile","none","none","#0085FC",14,false,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[130,0,60,40,"Contact","none","none","#0085FC",14,false,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,55,780,80,"Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.","none","none",null,14,true,false,false,null,true,4,{"vertical":"top","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Vertical navigation pills with description",148,780,135,[[0,0,220,160,"","none","none","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,220,40,"Home","#0085FC","none","#ffffff",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,40,220,40,"Profile","none","none","#0085FC",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,80,220,40,"Messages","none","none","#0085FC",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,120,220,40,"Settings","none","none","#0085FC",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[240,0,560,160,"Cillum ad ut irure tempor velit nostrud occaecat ullamco aliqua anim Lorem sint. Veniam sint duis incididunt do esse magna mollit excepteur laborum qui. Id id reprehenderit sit est eu aliqua occaecat quis et velit excepteur laborum mollit dolore eiusmod. Ipsum dolor in occaecat commodo et voluptate minim reprehenderit mollit pariatur. Deserunt non laborum enim et cillum eu deserunt excepteur ea incididunt minim occaecat.","none","none",null,14,true,false,false,null,true,4,{"vertical":"top","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navbar",149,800,60,[[0,0,800,60,"","#F8F9FA","none","#181819",16,true,false,false,null,false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,10,400,40,"","none","none","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,10,80,40,"Navbar","none","none","#181819",16,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[80,10,50,40,"Home","none","none","#181819",14,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[130,10,70,40,"Link","none","none","#7C7C7D",14,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[200,10,90,40,"Dropdown","none","none","#7C7C7D",14,true,false,false,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[273,27.5,10,5,"","#7C7C7D","none","#7C7C7D",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":"south","flipH":false,"flipV":false,"radius":5}],[290,10,80,40,"Disabled","none","none","#ADAEAF",14,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[720,10,70,40,"Search","none","#33A64C","#33A64C",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[530,10,180,40,"Search","#ffffff","#CED4DA","#6C767D",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navbar with image",150,800,60,[[0,0,800,60,"","#F8F9FA","none","#181819",16,true,false,false,null,false,55,{"vertical":"middle","top":2,"bottom":2,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[10,10,40,40,"","#54407A","none","#181819",12,false,false,false,"logo",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navbar with image",151,800,60,[[0,0,800,60,"Bootstrap","#F8F9FA","none","#181819",16,true,false,false,null,true,55,{"vertical":"middle","top":2,"bottom":2,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[10,10,40,40,"","#54407A","none","#181819",12,false,false,false,"logo",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navbar with forms",152,800,60,[[0,0,800,60,"","#F8F9FA","none","#181819",16,true,false,false,null,false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[10,10,180,40,"Search","#ffffff","#CED4DA","#6C767D",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[200,10,70,40,"Search","none","#33A64C","#33A64C",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navbar",153,800,60,[[0,0,800,60,"","#F8F9FA","none","#181819",16,true,false,false,null,false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,10,80,40,"","none","none","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,10,80,40,"Navbar","none","none","#181819",16,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[720,10,70,40,"Search","none","#33A64C","#33A64C",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[530,10,180,40,"Search","#ffffff","#CED4DA","#6C767D",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navbar with input group",154,800,60,[[0,0,800,60,"","#F8F9FA","none","#181819",16,true,false,false,null,false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[10,10,200,40,"Username","#FFFFFF","#CED4DA","#7D868C",14,true,false,true,"rrect",true,50,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[10,10,40,40,"@","#E9ECEF","#CED4DA","#7D868C",12,false,false,true,"leftButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navbar with varying button sizes",155,800,60,[[0,0,800,60,"","#F8F9FA","none","#181819",16,true,false,false,null,false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[10,10,120,40,"Main button","none","#33A64C","#33A64C",14,false,false,true,"rrect",true,0,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[130,15,120,30,"Smaller button","none","#6C767D","#848D92",12,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navbar with inline element",156,800,60,[[0,0,800,60,"Navbar text with an inline element","#F8F9FA","none","#7C7C7D",16,true,false,false,null,true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navbar with text",157,800,60,[[0,0,800,60,"Navbar text with an inline element","#F8F9FA","none","#7C7C7D",16,false,false,false,null,true,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,10,400,40,"","none","none","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,10,140,40,"Navbar w/ text","none","none","#181819",16,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[140,10,60,40,"Home","none","none","#181819",14,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[200,10,80,40,"Features","none","none","#7C7C7D",14,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[280,10,70,40,"Pricing","none","none","#7C7C7D",14,true,false,false,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navbar dark",158,800,60,[[0,0,800,60,"","#343A40","none","#ffffff",16,true,false,false,null,false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,10,350,40,"","none","none","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,10,80,40,"Navbar","none","none","#ffffff",16,true,false,false,null,true,15,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[80,10,60,40,"Home","none","none","#ffffff",14,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[140,10,80,40,"Features","none","none","#9A9DA0",14,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[220,10,70,40,"Pricing","none","none","#9A9DA0",14,true,false,false,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[290,10,60,40,"About","none","none","#9A9DA0",14,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[720,10,70,40,"Search","none","#1CA5B8","#1CA5B8",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[530,10,180,40,"Search","#ffffff","#CED4DA","#6C767D",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navbar blue",159,800,60,[[0,0,800,60,"","#0085FC","none","#ffffff",16,true,false,false,null,false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,10,350,40,"","none","none","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,10,80,40,"Navbar","none","none","#ffffff",16,true,false,false,null,true,15,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[80,10,60,40,"Home","none","none","#ffffff",14,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[140,10,80,40,"Features","none","none","#79BFFD",14,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[220,10,70,40,"Pricing","none","none","#79BFFD",14,true,false,false,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[290,10,60,40,"About","none","none","#79BFFD",14,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[720,10,70,40,"Search","none","#ffffff","#ffffff",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[530,10,180,40,"Search","#ffffff","#CED4DA","#6C767D",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Navbar light",160,800,60,[[0,0,800,60,"","#E3F3FD","none","#ffffff",16,true,false,false,null,false,15,{"vertical":"middle","top":15,"bottom":15,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,10,350,40,"","none","none","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,10,80,40,"Navbar","none","none","#161819",16,true,false,false,null,true,15,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[80,10,60,40,"Home","none","none","#161819",14,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[140,10,80,40,"Features","none","none","#71797E",14,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[220,10,70,40,"Pricing","none","none","#71797E",14,true,false,false,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[290,10,60,40,"About","none","none","#71797E",14,false,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[720,10,70,40,"Search","none","#0085FC","#0085FC",14,false,false,true,"rrect",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[530,10,180,40,"Search","#ffffff","#CED4DA","#6C767D",14,true,false,true,"rrect",true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":false,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Pagination",161,180,30,[[0,0,180,30,"","#ffffff","#DEE2E6","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,70,30,"Previous","#ffffff","#DEE2E6","#0085FC",14,false,false,true,"leftButton",true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[70,0,30,30,"1","#ffffff","#DEE2E6","#0085FC",14,false,false,true,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[100,0,30,30,"2","#ffffff","#DEE2E6","#0085FC",14,false,false,true,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[130,0,30,30,"3","#ffffff","#DEE2E6","#0085FC",14,false,false,true,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[160,0,60,30,"Next","#ffffff","#DEE2E6","#0085FC",14,false,false,true,"rightButton",true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Pagination",162,180,30,[[0,0,180,30,"","#ffffff","#DEE2E6","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[0,0,30,30,"<<","#ffffff","#DEE2E6","#0085FC",14,false,false,true,"leftButton",true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[30,0,30,30,"1","#ffffff","#DEE2E6","#0085FC",14,false,false,true,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[60,0,30,30,"2","#ffffff","#DEE2E6","#0085FC",14,false,false,true,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[90,0,30,30,"3","#ffffff","#DEE2E6","#0085FC",14,false,false,true,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}],[120,0,30,30,">>","#ffffff","#DEE2E6","#0085FC",14,false,false,true,"rightButton",true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"direction":null,"flipH":false,"flipV":false,"radius":5}]]],
 ["Pagination with disabled and active states",163,180,30,[[0,0,180,30,"","#ffffff","#DEE2E6","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,70,30,"Previous","#ffffff","#DEE2E6","#6C767D",14,false,false,true,"leftButton",true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[70,0,30,30,"1","#ffffff","#DEE2E6","#0085FC",14,false,false,true,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[100,0,30,30,"2","#0085FC","#DEE2E6","#ffffff",14,false,false,true,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[130,0,30,30,"3","#ffffff","#DEE2E6","#0085FC",14,false,false,true,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[160,0,60,30,"Next","#ffffff","#DEE2E6","#0085FC",14,false,false,true,"rightButton",true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Pagination, big",164,120,40,[[0,0,120,40,"","#ffffff","#DEE2E6","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,40,40,"1","#0085FC","#DEE2E6","#ffffff",16,false,false,true,"leftButton",true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[40,0,40,40,"2","#ffffff","#DEE2E6","#0085FC",16,false,false,true,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[80,0,40,40,"3","#ffffff","#DEE2E6","#0085FC",16,false,false,true,"rightButton",true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Pagination, small",165,75,25,[[0,0,75,25,"","#ffffff","#DEE2E6","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,25,25,"1","#0085FC","#DEE2E6","#ffffff",12,false,false,true,"leftButton",true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[25,0,25,25,"2","#ffffff","#DEE2E6","#0085FC",12,false,false,true,null,true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[50,0,25,25,"3","#ffffff","#DEE2E6","#0085FC",12,false,false,true,"rightButton",true,5,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Popover",166,200,60,[[0,0,200,60,"And here's some amazing content. It's very engaging. Right?","#ffffff","#CCCCCC",null,10,true,false,true,"popover",true,5,{"vertical":"bottom","top":5,"bottom":5,"wrap":true,"direction":"south","pointer":35,"depth":5,"radius":35,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[5,0,195,25,"Popover title","#F7F7F7","#CCCCCC",null,12,true,false,true,"topButton",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Popover on top",167,200,80,[[0,0,200,50,"Vivamus sagittis lacus vel augue laoreet rutrum faucibus.","#ffffff","#CCCCCC",null,10,true,false,true,"popover",true,0,{"vertical":"top","top":-5,"bottom":10,"wrap":true,"direction":null,"pointer":100,"depth":5,"radius":100,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[50,50,100,30,"Popover on top","#6C767D","none","#FFFFFF",12,false,false,true,"rrect",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Progress bar",168,800,20,[[0,0,800,20,"","#E9ECEF","none",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,250,20,"","#0085FC","none",null,12,false,false,true,"leftButton",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Progress bar with label",169,800,20,[[0,0,800,20,"","#E9ECEF","none",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,250,20,"25%","#0085FC","none","#ffffff",12,false,false,true,"leftButton",true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Progress bar, green",170,800,20,[[0,0,800,20,"","#E9ECEF","none",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,250,20,"","#33A64C","none",null,12,false,false,true,"leftButton",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Progress bar, azure",171,800,20,[[0,0,800,20,"","#E9ECEF","none",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,250,20,"","#1CA5B8","none",null,12,false,false,true,"leftButton",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Progress bar, yellow",172,800,20,[[0,0,800,20,"","#E9ECEF","none",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,250,20,"","#FFBC26","none",null,12,false,false,true,"leftButton",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Progress bar, red",173,800,20,[[0,0,800,20,"","#E9ECEF","none",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,250,20,"","#DB2843","none",null,12,false,false,true,"leftButton",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Progress, multiple",174,800,20,[[0,0,800,20,"","#E9ECEF","none",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,550,20,"","#1CA5B8","none",null,12,false,false,true,"leftButton",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,400,20,"","#33A64C","none",null,12,false,false,true,"leftButton",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,150,20,"","#0085FC","none",null,12,false,false,true,"leftButton",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Progress bar, striped, blue",175,800,20,[[0,0,800,20,"","#f6f6f6","none",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,500,20,"","#0085FC","none","#FFFFFF",12,false,false,false,"leftButtonStriped",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Progress Bar, striped, green",176,800,20,[[0,0,800,20,"","#f6f6f6","none",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,500,20,"","#59B958","none","#FFFFFF",12,false,false,false,"leftButtonStriped",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Progress bar, striped, light blue",177,800,20,[[0,0,800,20,"","#f6f6f6","none",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,500,20,"","#55BFE0","none","#FFFFFF",12,false,false,false,"leftButtonStriped",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Progress bar, striped, yellow",178,800,20,[[0,0,800,20,"","#f6f6f6","none",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,500,20,"","#EFAC43","none","#FFFFFF",12,false,false,false,"leftButtonStriped",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Progress bar, striped, red",179,800,20,[[0,0,800,20,"","#f6f6f6","none",null,12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,500,20,"","#DB524C","none","#FFFFFF",12,false,false,false,"leftButtonStriped",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Scrollspy",180,800,300,[[0,0,800,40,"Navbar","#F8F9FA","none",null,14,true,false,false,null,true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[590,5,50,30,"@fat","#0085FC","none","#FFFFFF",12,false,false,true,"rrect",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[640,5,60,30,"@mdo","none","none","#0085FC",12,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[700,5,90,30,"Dropdown","none","none","#0085FC",12,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[773,17.5,10,5,"","#0085FC","none","#0085FC",12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"south","pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,800,200,"@fatAd leggings keytar, brunch id art party dolor labore. Pitchfork yr enim lo-fi before they sold out qui. Tumblr farm-to-table bicycle rights whatever. Anim keffiyeh carles cardigan. Velit seitan mcsweeney's photo booth 3 wolf moon irure. Cosby sweater lomo jean shorts, williamsburg hoodie minim qui you probably haven't heard of them et cardigan trust fund culpa biodiesel wes anderson aesthetic. Nihil tattooed accusamus, cred irony biodiesel keffiyeh artisan ullamco consequat.@mdoVeniam marfa mustache skateboard, adipisicing fugiat velit pitchfork beard. Freegan beard aliqua cupidatat mcsweeney's vero. Cupidatat four loko nisi, ea helvetica nulla carles. Tattooed cosby sweater food truck, mcsweeney's quis non freegan vinyl. Lo-fi wes anderson +1 sartorial. Carles non aesthetic exercitation quis gentrify. Brooklyn adipisicing craft beer vice keytar deserunt.","none","none","#212529",12,true,false,false,null,true,4,{"vertical":"top","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[780,0,20,200,"","#F1F1F1","none","#212529",12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[782,20,16,45,"","#C1C1C1","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[785,7.5,10,5,"","#C1C1C1","none",null,12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"north","pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[785,187.5,10,5,"","#505050","none",null,12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"south","pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Nested nav",181,800,330,[[0,0,300,330,"","#F8F9FA","none","#323232",14,true,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[100,0,100,330,"","none","none","#0085FC",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[100,0,100,40,"Navbar","none","none","#0085FC",18,false,false,false,null,true,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[100,40,100,40,"Item 1","#0085FC","none","#FFFFFF",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[100,80,100,40,"Item 1-1","none","none","#0085FC",14,true,false,true,"rrect",true,30,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[100,120,100,40,"Item 1-2","none","none","#0085FC",14,true,false,true,"rrect",true,30,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[100,160,100,40,"Item 2","none","none","#0085FC",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[100,200,100,40,"Item 3","none","none","#0085FC",14,true,false,true,"rrect",true,15,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[100,240,100,40,"Item 3-1","none","none","#0085FC",14,true,false,true,"rrect",true,30,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[100,280,100,40,"Item 3-1","none","none","#0085FC",14,true,false,true,"rrect",true,30,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[320,0,480,330,"Item 1Ex consequat commodo adipisicing exercitation aute excepteur occaecat ullamco duis aliqua id magna ullamco eu. Do aute ipsum ipsum ullamco cillum consectetur ut et aute consectetur labore. Fugiat laborum incididunt tempor eu consequat enim dolore proident. Qui laborum do non excepteur nulla magna eiusmod consectetur in. Aliqua et aliqua officia quis et incididunt voluptate non anim reprehenderit adipisicing dolore ut consequat deserunt mollit dolore. Aliquip nulla enim veniam non fugiat id cupidatat nulla elit cupidatat commodo velit ut eiusmod cupidatat elit dolore.Item 1-1Amet tempor mollit aliquip pariatur excepteur commodo do ea cillum commodo Lorem et occaecat elit qui et. Aliquip labore ex ex esse voluptate occaecat Lorem ullamco deserunt. Aliqua cillum excepteur irure consequat id quis ea. Sit proident ullamco aute magna pariatur nostrud labore. Reprehenderit aliqua commodo eiusmod aliquip est do duis amet proident magna consectetur consequat eu commodo fugiat non quis. Enim aliquip exercitation ullamco adipisicing voluptate","none","none","#323232",14,true,false,false,null,true,4,{"vertical":"top","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[780,0,20,330,"","#F1F1F1","none","#323232",12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[782,20,16,45,"","#C1C1C1","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[785,7.5,10,5,"","#C1C1C1","none",null,12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"north","pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[785,317.5,10,5,"","#505050","none",null,12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"south","pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Nav with list-group",182,800,160,[[0,0,250,160,"","#FFFFFF","#DFDFDF","#000000",12,false,false,false,"anchor",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,250,40,"Item 1","#0085FC","#DFDFDF","#ffffff",14,true,false,true,"topButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,40,250,40,"Item 2","#FFFFFF","#DFDFDF","#000000",14,true,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,80,250,40,"Item 3","#FFFFFF","#DFDFDF","#000000",14,true,false,false,null,true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,120,250,40,"Item 4","#FFFFFF","#DFDFDF","#000000",14,true,false,true,"bottomButton",true,10,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[270,0,530,160,"Item 1Ex consequat commodo adipisicing exercitation aute excepteur occaecat ullamco duis aliqua id magna ullamco eu. Do aute ipsum ipsum ullamco cillum consectetur ut et aute consectetur labore. Fugiat laborum incididunt tempor eu consequat enim dolore proident. Qui laborum do non excepteur nulla magna eiusmod consectetur in. Aliqua et aliqua officia quis et incididunt voluptate non anim reprehenderit adipisicing dolore ut consequat deserunt mollit dolore. Aliquip nulla enim veniam non fugiat id cupidatat nulla elit cupidatat commodo velit ut eiusmod cupidatat elit dolore.","none","none","#323232",14,true,false,false,null,true,4,{"vertical":"top","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[780,0,20,160,"","#F1F1F1","none","#323232",12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[782,20,16,45,"","#C1C1C1","none",null,12,false,false,false,null,false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[785,7.5,10,5,"","#C1C1C1","none",null,12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"north","pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[785,147.5,10,5,"","#505050","none",null,12,false,false,false,"triangle",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":"south","pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Button with spinner",183,40,40,[[0,0,40,40,"","#59AFFD","none","#ffffff",12,false,false,true,"rrect",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[10,10,20,20,"","#59AFFD","#ffffff","#ffffff",12,false,false,false,"arc",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0.25,"end":1,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Button with spinner",184,110,40,[[0,0,110,40,"Loading...","#59AFFD","none","#ffffff",12,false,false,true,"rrect",true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[15,10,20,20,"","#59AFFD","#ffffff","#ffffff",12,false,false,false,"arc",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0.25,"end":1,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Button with grow spinner",185,40,40,[[0,0,40,40,"","#59AFFD","none","#ffffff",12,false,false,true,"rrect",false,10,{"vertical":"middle","top":10,"bottom":10,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[10,10,20,20,"","#ffffff","none","#ffffff",12,false,false,false,"ellipse",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Button with grow spinner",186,110,40,[[0,0,110,40,"Loading...","#59AFFD","none","#ffffff",12,false,false,true,"rrect",true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[15,10,20,20,"","#ffffff","none","#ffffff",12,false,false,false,"ellipse",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Toast",187,320,80,[[0,0,320,80,"Hello, world! This is a toast message.","#FEFEFE","#DFE0E0","#212529",12,true,false,true,"rrect",true,15,{"vertical":"bottom","top":15,"bottom":15,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,320,40,"","#ffffff","#DFE0E0","#212529",12,false,false,true,"topButton",false,4,{"vertical":"middle","top":0,"bottom":0,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[10,10,20,20,"Bootstrap","#0084FC","#DFE0E0","#6C767D",12,true,true,true,"rrect",true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":true,"checkedFill":null,"labelOutside":true,"flipH":false,"flipV":false}],[295,16,10,10,"11 mins ago","none","#808080","#6C767D",11,false,false,false,"x",true,10,{"vertical":"middle","top":10,"bottom":10,"wrap":false,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":true,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Tooltip on top",188,110,60,[[10,0,90,30,"Tooltip on top","#1A1A1A","none","#FFFFFF",12,false,false,true,"popover",true,0,{"vertical":"top","top":-10,"bottom":10,"wrap":true,"direction":null,"pointer":45,"depth":5,"radius":45,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,30,110,30,"Tooltip on top","#6C767D","none","#FFFFFF",14,false,false,true,"rrect",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Tooltip on right",189,230,30,[[120,3,110,24,"Tooltip on right","#1A1A1A","none","#FFFFFF",12,false,false,true,"popover",true,5,{"vertical":"top","top":-10,"bottom":10,"wrap":true,"direction":"south","pointer":12,"depth":5,"radius":12,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,120,30,"Tooltip on right","#6C767D","none","#FFFFFF",14,false,false,true,"rrect",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Tooltip on bottom",190,130,60,[[10,30,110,30,"Tooltip on bottom","#1A1A1A","none","#FFFFFF",12,false,false,true,"popover",true,0,{"vertical":"top","top":-5,"bottom":0,"wrap":true,"direction":"west","pointer":55,"depth":5,"radius":55,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,0,130,30,"Tooltip on bottom","#6C767D","none","#FFFFFF",14,false,false,true,"rrect",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Tooltip on left",191,210,30,[[0,3,100,24,"Tooltip on left","#1A1A1A","none","#FFFFFF",12,false,false,true,"popover",true,0,{"vertical":"top","top":-10,"bottom":10,"wrap":true,"direction":"north","pointer":12,"depth":5,"radius":12,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[100,0,110,30,"Tooltip on left","#6C767D","none","#FFFFFF",14,false,false,true,"rrect",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
 ["Tooltip with HTML",192,140,60,[[10,0,120,30,"Tooltip with HTML","#1A1A1A","none","#FFFFFF",12,false,false,true,"popover",true,0,{"vertical":"top","top":-10,"bottom":10,"wrap":true,"direction":null,"pointer":60,"depth":5,"radius":60,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}],[0,30,140,30,"Tooltip with HTML","#6C767D","none","#FFFFFF",14,false,false,true,"rrect",true,5,{"vertical":"middle","top":5,"bottom":5,"wrap":true,"direction":null,"pointer":0,"depth":5,"radius":5,"start":0,"end":0.8,"checked":false,"muted":false,"checkedFill":null,"labelOutside":false,"flipH":false,"flipV":false}]]],
];
const bootstrapPrimitiveData=[
 ["Alert",800.0,40.0,"A simple primary alert!","#CCE7FE","#B8DCFE","#004583",0.0,5.0,"left",10.0,false],
 ["Alert",800.0,40.0,"A simple secondary alert!","#E2E3E5","#D6D8DB","#383D41",0.0,5.0,"left",10.0,false],
 ["Alert",800.0,40.0,"A simple success alert!","#E0F0D6","none","#59B958",0.0,5.0,"left",10.0,false],
 ["Alert",800.0,40.0,"A simple danger alert!","#F8D6DA","#F4C5CB","#711623",0.0,5.0,"left",10.0,false],
 ["Alert",800.0,40.0,"A simple warning alert!","#FFF1CF","#FFECBC","#856110",0.0,5.0,"left",10.0,false],
 ["Alert",800.0,40.0,"A simple info alert!","#D1EDF1","#BFE6EB","#0E5560",0.0,5.0,"left",10.0,false],
 ["Alert",800.0,40.0,"A simple light alert!","#FEFEFE","#FDFDFE","#818182",0.0,5.0,"left",10.0,false],
 ["Alert",800.0,40.0,"A simple dark alert!","#D6D8D9","#C6C8CA","#1B1E21",0.0,5.0,"left",10.0,false],
 ["Badge",60.0,40.0,"New","#6C767D","none","#FFFFFF",18.0,5.0,"left",10.0,true],
 ["Badge, primary",60.0,20.0,"Primary","#0085FC","none","#FFFFFF",14.0,5.0,"left",0.0,true],
 ["Badge, secondary",80.0,20.0,"Secondary","#6C767D","none","#FFFFFF",14.0,5.0,"left",0.0,true],
 ["Badge, success",65.0,20.0,"Success","#33A64C","none","#FFFFFF",14.0,5.0,"left",0.0,true],
 ["Badge, danger",60.0,20.0,"Danger","#DB2843","none","#FFFFFF",14.0,5.0,"left",0.0,true],
 ["Badge, warning",65.0,20.0,"Warning","#FFBC26","none","#000000",14.0,5.0,"left",0.0,true],
 ["Badge, info",35.0,20.0,"Info","#1CA5B8","none","#FFFFFF",14.0,5.0,"left",0.0,true],
 ["Badge, light",45.0,20.0,"Light","#F8F9FA","none","#000000",14.0,5.0,"left",0.0,true],
 ["Badge, dark",40.0,20.0,"Dark","#343A40","none","#FFFFFF",14.0,5.0,"left",0.0,true],
 ["Breadcrumb, one level",800.0,40.0,"Home","#E9ECEF","none","#6C757D",14.0,5.0,"left",0.0,false],
 ["Breadcrumb, two level",800.0,40.0,"Home / Library","#E9ECEF","none","#6C757D",14.0,5.0,"left",0.0,false],
 ["Breadcrumb, three level",800.0,40.0,"Home / Library / Data","#E9ECEF","none","#6C757D",14.0,5.0,"left",0.0,false],
 ["Button, primary",80.0,40.0,"Primary","#0085FC","none","#FFFFFF",16.0,5.0,"center",0.0,false],
 ["Button, secondary",100.0,40.0,"Secondary","#6C767D","none","#FFFFFF",16.0,5.0,"center",0.0,false],
 ["Button, success",90.0,40.0,"Success","#33A64C","none","#FFFFFF",16.0,5.0,"center",0.0,false],
 ["Button, danger",80.0,40.0,"Danger","#DB2843","none","#FFFFFF",16.0,5.0,"center",0.0,false],
 ["Button, warning",90.0,40.0,"Warning","#FFBC26","none","#FFFFFF",16.0,5.0,"center",0.0,false],
 ["Button, info",50.0,40.0,"Info","#1CA5B8","none","#FFFFFF",16.0,5.0,"center",0.0,false],
 ["Button, light",60.0,40.0,"Light","#F8F9FA","none","#000000",16.0,5.0,"center",0.0,false],
 ["Button, dark",60.0,40.0,"Dark","#343A40","none","#ffffff",16.0,5.0,"center",0.0,false],
 ["Button, link",60.0,40.0,"Link","none","none","#0085FC",16.0,5.0,"center",0.0,false],
 ["Button, primary",80.0,40.0,"Primary","none","#0085FC","#0085FC",16.0,5.0,"center",0.0,false],
 ["Button, secondary",100.0,40.0,"Secondary","none","#6C767D","#6C767D",16.0,5.0,"center",0.0,false],
 ["Button, success",90.0,40.0,"Success","none","#33A64C","#33A64C",16.0,5.0,"center",0.0,false],
 ["Button, danger",80.0,40.0,"Danger","none","#DB2843","#DB2843",16.0,5.0,"center",0.0,false],
 ["Button, warning",90.0,40.0,"Warning","none","#FFBC26","#FFBC26",16.0,5.0,"center",0.0,false],
 ["Button, info",50.0,40.0,"Info","none","#1CA5B8","#1CA5B8",16.0,5.0,"center",0.0,false],
 ["Button, light",60.0,40.0,"Light","none","#F8F9FA","#F8F9FA",16.0,5.0,"center",0.0,false],
 ["Button, dark",60.0,40.0,"Dark","none","#343A40","#343A40",16.0,5.0,"center",0.0,false],
 ["Block level button",800.0,40.0,"Block level button","#0085FC","none","#FFFFFF",16.0,5.0,"center",0.0,false],
 ["Block level button",800.0,40.0,"Block level button","#6C767D","none","#FFFFFF",16.0,5.0,"center",0.0,false],
 ["Readonly input",800.0,40.0,"Readonly input here...","#E9ECEF","#CED4DA","#505050",14.0,5.0,"left",10.0,false],
];
const bootstrapExtraData=[
 ["Alert",800,210,"Title' + \n\t\t\t\t\t\t'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ' + \n\t\t\t\t\t\t'ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt ' + \n\t\t\t\t\t\t'in culpa qui officia deserunt mollit anim id est laborum.' + \n\t\t\t\t\t\t'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et ' + \n\t\t\t\t\t\t'dolore magna aliqua.","rrect","#E0F0D6","none","#59B958",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Pill badge, primary",70,20,"Primary","rect","#0085FC","none","#FFFFFF",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Pill badge, secondary",90,20,"Secondary","rect","#6C767D","none","#FFFFFF",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Pill badge, success",75,20,"Success","rect","#33A64C","none","#FFFFFF",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Pill badge, danger",65,20,"Danger","rect","#DB2843","none","#FFFFFF",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Pill badge, warning",75,20,"Warning","rect","#FFBC26","none","#000000",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Pill badge, info",45,20,"Info","rect","#1CA5B8","none","#ffffff",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Pill badge, light",55,20,"Light","rect","#F8F9FA","none","#000000",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Pill badge, dark",50,20,"Dark","rect","#343A40","none","#ffffff",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":true,"border":1}],
 ["Carousel",800,300,"First slide","rect","#777777","none","#555555",40,"center",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Text",170,160,"Some example text that's free-flowing within the dropdown menu.And this is more example text.","rrect","#FFFFFF","#999999","#6C767D",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Range input",800,20,"Example range input","rangeInput","#E3DDD8","#9D968E","#777777",14,"left",{"checked":false,"slider":0.78,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Checkbox without label",10,10,"","checkbox2","#EDEDED",null,null,14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Radio button without label",10,10,"","radioButton2","#EDEDED",null,null,14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Switch",20,10,"Toggle this switch element","switch","#ffffff","#ADB6BD","#212529",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Switch",20,10,"Disabled switch element","switch","#E9ECEF","#ADB6BD","#7D868C",14,"left",{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Range input",800,20,"Example range ","rangeInput","#DEE2E6","#0085FC","#777777",14,"left",{"checked":false,"slider":0.6,"start":0.25,"end":1,"rounded":false,"border":1}],
 ["Border spinner",30,30,"","arc",null,"#0085FC",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
 ["Border spinner",30,30,"","arc",null,"#6C767D",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
 ["Border spinner",30,30,"","arc",null,"#34A64D",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
 ["Border spinner",30,30,"","arc",null,"#DB2843",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
 ["Border spinner",30,30,"","arc",null,"#FFBC26",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
 ["Border spinner",30,30,"","arc",null,"#1CA5B8",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
 ["Border spinner",30,30,"","arc",null,"#F8F9FA",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
 ["Border spinner",30,30,"","arc",null,"#343A40",null,14,null,{"checked":false,"slider":0.5,"start":0.25,"end":1,"rounded":false,"border":4}],
];
const bootstrapSourceOrder="PPPPPPPPEPCPPPPPPPPEEEEEEEEPPPPPPPPPPPPPPPPPPPPPPCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCECCCCCCCCCCCCCCCCCCCCCCECCCCCCCPCCECCCCEECCCCCCCCCCCEECCECCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCEEEEEEEECCCCCCCCCC";
const bootstrapPrimitives=new Map(bootstrapPrimitiveData.map(([name,width,height,label,fill,stroke,color,size,radius,align,spacing,bold],index)=>[
 'Bootstrap: '+name+' '+(index+1),{name,width,height,label,fill,stroke,color,size:size||14,radius,align,spacing,bold},
]));
const bootstrapComposites=new Map(bootstrapCompositeData.map(([name,variant,width,height,parts])=>[
 'Bootstrap: '+name+' variant '+variant,{name,width,height,parts},
]));
const bootstrapExtras=new Map(bootstrapExtraData.map(([name,width,height,label,kind,fill,stroke,color,size,align,layout],index)=>[
 'Bootstrap: '+name+' extra '+(index+1),{name,width,height,label,kind,fill,stroke,color,size,align,layout},
]));
const bootstrapPalette=(()=>{
 const categories={P:[...bootstrapPrimitives.keys()],C:[...bootstrapComposites.keys()],E:[...bootstrapExtras.keys()]};
 const indexes={P:0,C:0,E:0};
 return [...bootstrapSourceOrder].map(category=>categories[category][indexes[category]++]);
})();
// Draw.io v31.4.2 Sidebar-SAP.js annotation templates.
const sapAnnotations=new Map([
 ['SAP: Interface (Blue)',{name:'Interface',width:57,height:16,parts:[[0,0,57,16,'Interface','#ffffff','#0070f3','#0a74f3',10,false,true,true,null,true,2,{font:'Arial',radius:8,strokeWidth:1.5}]]}],
 ['SAP: Interface (Slate)',{name:'Interface',width:57,height:16,parts:[[0,0,57,16,'Interface','#ffffff','#475f75','#475f75',10,false,true,true,null,true,2,{font:'Arial',radius:8,strokeWidth:1.5}]]}],
 ...[
  ['Authenticate','','#f5fae5','#188918','#188918','#178b1b'],
  ['Authorize','','#f1edff','#470bed','#5d36ff','#470bed'],
  ['Generic Protocol','','#f5f6f7','#475f75','#475f75','#475f75'],
  ['Trust','','#fff0fa','#CC00DC','#cc00dc','#cc00dc'],
  ['Protocol',' (Blue)','#EBF8FF','#0070F2','#0070f2','#0070F2'],
  ['Protocol',' (Teal)','#dafdf5','#07838f','#07838f','#07838f'],
 ].map(([name,variant,fill,stroke,color,edge])=>['SAP: '+name+variant,{name,width:125,height:16,parts:[
  [40,0,41.99,16,'TEXT',fill,stroke,color,10,false,true,true,null,true,2,{font:'Arial',radius:8,strokeWidth:1.5}],
  [0,0,125,16,'','none',edge,null,10,false,false,false,'inline-edit-path',false,2,{strokeWidth:1.5,path:'M0 8H40M82.62 8.08L120 7.95'}],
  [0,0,125,16,'',edge,edge,null,10,false,false,false,'inline-edit-path',false,2,{strokeWidth:1.5,path:'M119 6L124.25 7.95L119 9.9Z'}],
 ]}]),
]);
// Draw.io v31.4.2 Sidebar-SAP.js Cloud Connector and wide Diagram Title.
const sapEssentialsCloud='SAP Essentials: Cloud Connector';
const sapWideDiagramTitle='SAP Essentials: Diagram Title (Wide)';
const sapEssentialsCloudTemplate={name:'Cloud Connector',width:200,height:160,parts:[
 [0,0,200,160,'','#FFFFFF','#0070F2',null,12,false,false,true,null,false,2,{radius:8,strokeWidth:1.5}],
 [15,15,28,30,'SAP On-Premise\nSolutions','none','none','#000000',16,true,true,false,null,true,15,{image:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjUgLTAuNSAyNi4wODQgMjgiIGhlaWdodD0iMjgiIHdpZHRoPSIyNi4wODQiPiYjeGE7CSAgPHN0eWxlIHR5cGU9InRleHQvY3NzIj4uc3QwIHsgc3RvcC1jb2xvcjogcmdiKDM1LCAxNDksIDI1NSk7IH0gLnN0MSB7IHN0b3AtY29sb3I6IHJnYigwLCA4NywgMjEwKTsgfSA8L3N0eWxlPiYjeGE7CTxkZWZzPiYjeGE7CQk8bGluZWFyR3JhZGllbnQgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIHkyPSIyMy43OTIiIHgyPSIyMy4yNTYiIHkxPSIzLjQ3NCIgeDE9IjEuODY1IiBpZD0iQSI+JiN4YTsJCQk8c3RvcCBjbGFzcz0ic3QwIi8+JiN4YTsJCQk8c3RvcCBjbGFzcz0ic3QxIiBvZmZzZXQ9IjEiLz4mI3hhOwkJPC9saW5lYXJHcmFkaWVudD4mI3hhOwk8L2RlZnM+JiN4YTsJPHBhdGggZmlsbD0idXJsKCNBKSIgZD0iTTI0LjEwNCA4LjEwMmE0Ljk3IDQuOTcgMCAwIDEgMS4wNDIgMS41MzRjLjI5MS41NDkuNDM4IDEuMTUyLjQzOCAxLjgxdjExLjcyNWMwIDEuMjQxLS40MjEgMi4yNjUtMS4yNjIgMy4wNjgtLjgzOC44NDItMS44OCAxLjI2MS0zLjEyMSAxLjI2MUgzLjgyN2E0LjE4IDQuMTggMCAwIDEtMy4wNjgtMS4yNjFDLS4wODEgMjUuNDM2LS41IDI0LjQxMi0uNSAyMy4xNzFWMTEuNDQ0YzAtMS4zODcuNDkxLTIuNTAyIDEuNDc4LTMuMzQyTDkuNjM4LjU5NkE0LjUgNC41IDAgMCAxIDEyLjU5NC0uNSA0LjA5IDQuMDkgMCAwIDEgMTUuNDQ0LjU5NnptLTkuMzcgNy44MzZIMTAuMzV2OC43MTNoNC4zODR6bTcuNzgyLTQuNDk0YzAtLjQ3My0uMTQ3LS44NTktLjQzOC0xLjE1bC04LjY1OC03LjUwNmMtLjYyMS0uNDczLTEuMjYxLS40NzMtMS45MTggMGwtOC42NTUgNy41MDZjLS4yOTMuMjkzLS40MzguNjc3LS40MzggMS4xNTJ2MTEuNzI1YzAgLjQzOC4xMjguODAzLjM4NCAxLjA5NmExLjUzIDEuNTMgMCAwIDAgMS4wNC4zODRoMy42MTd2LTguNzEzYzAtLjgwMy4yNzQtMS40OC44MjEtMi4wMjcuNTg2LS41ODYgMS4yOC0uODc3IDIuMDgzLS44NzdoNC4zODRhMi42NiAyLjY2IDAgMCAxIDIuMDI3Ljg3N2MuNTQ5LjU0Ny44MjIgMS4yMjQuODIyIDIuMDI3djguNzEzaDMuNjE3Yy40MzggMCAuNzg0LS4xMjggMS4wNC0uMzg0LjE0NC0uMTQzLjI1Ny0uMzE0LjMzMy0uNTAzcy4xMTEtLjM5LjEwNi0uNTkzeiIvPiYjeGE7PC9zdmc+",font:'Arial',labelOutside:true,wrap:true}],
 [86,65,50,50,'','#EDEFF0','#D5DADD',null,12,false,false,false,'sap-service-icon',false,2,{image:libraryImageEntries.get('SAP Foundational: Cloud Connector').url}],
 [61,115,100,39,'Cloud\nConnector','none','none','#000000',12,false,false,false,null,true,2,{font:'Arial',wrap:true,vertical:'top',top:0}],
]};
const sapWideDiagramTitleTemplate={name:'Diagram Title',width:500,height:50,parts:[
 [0,0,500,50,'Diagram Level L1\nText for short description of diagram which should not exceed 3 lines of texts.\nAdvice: Keep it short and simple and just explain what it is, not every single step of the flow.','none','none','#475E75',12,true,false,false,null,true,2,{font:'Arial',wrap:true,captionStyles:[['Diagram Level L1',{'font-weight':'700'}]]}],
]};
// Draw.io v31.4.2 Sidebar-SAP.js SAML/OIDC.
const sapSamlOidc='SAP Essentials: SAML/OIDC';
const sapSamlLabel='SAP Essentials: SAML2/OIDC label';
const sapSamlLabelTemplate={name:'SAML2/OIDC',width:72,height:16,parts:[
 [0,0,72,16,'SAML2/OIDC','#f5fae5','#188918','#266f3a',10,false,true,true,null,true,2,{font:'Helvetica, Arial',radius:8,strokeWidth:1.5}],
]};
// Draw.io v31.4.2 Sidebar-SAP.js 3rd Party IdP and Protocols.
const sapIdpProtocols='SAP Essentials: 3rd Party IdP and Protocols';
const sapIdpImage='SAP Essentials: Protocol identity provider';
const sapIdpImageData="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjUgLTAuNSAyOCAyOCIgaGVpZ2h0PSIyOCIgd2lkdGg9IjI4Ij4mI3hhOwkgIDxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+LnN0MCB7IHN0b3AtY29sb3I6IHJnYig5MSwgMTE1LCAxMzkpOyB9IC5zdDEgeyBzdG9wLWNvbG9yOiByZ2IoMzQsIDUzLCA3Mik7IH0gPC9zdHlsZT4mI3hhOwk8ZGVmcz4mI3hhOwkJPGxpbmVhckdyYWRpZW50IGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiB5Mj0iMjUuMzA5IiB4Mj0iMjMuNDU0IiB5MT0iMy40NzQiIHgxPSIyLjAzOSIgaWQ9IkEiPiYjeGE7CQkJPHN0b3AgY2xhc3M9InN0MCIvPiYjeGE7CQkJPHN0b3AgY2xhc3M9InN0MSIgb2Zmc2V0PSIxIi8+JiN4YTsJCTwvbGluZWFyR3JhZGllbnQ+JiN4YTsJPC9kZWZzPiYjeGE7CTxwYXRoIGZpbGw9InVybCgjQSkiIGQ9Ik0yMS43NDcgMTMuMmExMS4zNSAxMS4zNSAwIDAgMSA0LjE2NCAzLjk0NWMxLjA1OSAxLjY4IDEuNTg5IDMuNTc5IDEuNTg5IDUuNjk5djMuMTIzYzAgMS4wMjItLjUzIDEuNTM0LTEuNTg5IDEuNTM0SDcuMjgyYy0uNDc1IDAtLjg1OS0uMTQ2LTEuMTUyLS40MzgtLjI5MS0uMjU2LS40MzgtLjYyMS0uNDM4LTEuMDk2di0xLjU4OUgxLjAzNGMtMS4wMjIgMC0xLjUzNC0uNTEyLTEuNTM0LTEuNTM0VjE5LjcyYTcuMjcgNy4yNyAwIDAgMSAxLjI2MS00LjE2NmMuODAzLTEuMjA5IDEuOTIxLTIuMTc1IDMuMjMzLTIuNzkzLS40NjQtLjUyOC0uODE4LTEuMTQzLTEuMDQyLTEuODA5YTYuODggNi44OCAwIDAgMS0uMzMtMi4wODFjMC0uODc3LjE2NS0xLjY4LjQ5NC0yLjQxMWE2LjE3IDYuMTcgMCAwIDEgMS4zMTUtMS45NzNjLjU2OC0uNTczIDEuMjM3LTEuMDM3IDEuOTczLTEuMzY5YTYuMDYgNi4wNiAwIDAgMSAyLjQxMS0uNDkzYy4yNTYgMCAuNDkzLjAxOC43MTIuMDUzYTIuNjUgMi42NSAwIDAgMSAuNzEyLjExQTcuNDEgNy40MSAwIDAgMSAxMi45MjYuMzc3YzEuMTM0LS41ODUgMi4zOTQtLjg4NiAzLjY3LS44NzcgMS4wOTYgMCAyLjEyLjIwMiAzLjA2OC42MDNzMS43NzEuOTY4IDIuNDY1IDEuNjk5Yy42OTQuNjk0IDEuMjQzIDEuNTE1IDEuNjQ1IDIuNDY1LjQwMy45MTIuNjAzIDEuOTE4LjYwMyAzLjAxNC4wMDMgMS4xNTItLjIzOSAyLjI5MS0uNzEyIDMuMzQyLS40MjIgMS4wMDEtMS4wOCAxLjg4NS0xLjkxOCAyLjU3NnpNMTYuNTk0IDIuNjIzYy0xLjMxNSAwLTIuNDI4LjQ1Ni0zLjM0MiAxLjM3MS0uODc3Ljg3Ny0xLjMxNSAxLjk3My0xLjMxNSAzLjI4OHMuNDM4IDIuNDI4IDEuMzE1IDMuMzQyYy45MTIuODc3IDIuMDI3IDEuMzE1IDMuMzQyIDEuMzE1czIuNDExLS40MzggMy4yODgtMS4zMTVhNC41NCA0LjU0IDAgMCAwIDEuMzY5LTMuMzQyYzAtMS4zMTUtLjQ1Ni0yLjQxMS0xLjM2OC0zLjI4OC0uODc3LS45MTQtMS45NzQtMS4zNzEtMy4yODktMS4zNzF6TTguNjUxIDUuNzQ5Yy0uODQyIDAtMS41NzEuMzEtMi4xOTIuOTMxLS41ODQuNTg0LS44NzcgMS4zMTUtLjg3NyAyLjE5MmEzLjA5IDMuMDkgMCAwIDAgLjg3NyAyLjE5MiAzLjA5IDMuMDkgMCAwIDAgMi4xOTIuODc3aDEuNzUzYTcuOTggNy45OCAwIDAgMS0xLjE1LTIuMTM3IDcuNjMgNy42MyAwIDAgMS0uNDM4LTIuNTJ2LS43NzFhNC4wMSA0LjAxIDAgMCAxIC4xNjMtLjc2NmgtLjMyOHpNMi42MjMgMjEuMzExaDMuMjMzYy4zMy0yLjUyMSAxLjM2OS00LjYwMyAzLjEyMy02LjI0N0g3LjI4M2MtMS4zMTUgMC0yLjQzLjQ1Ni0zLjM0NCAxLjM2OS0uODc3Ljg3Ny0xLjMxNSAxLjk3NC0xLjMxNSAzLjI4OXptMjEuNzU0IDEuNTM0YTcuNCA3LjQgMCAwIDAtLjYwMy0zLjAxNGMtLjM4My0uOTIxLS45NDItMS43NTgtMS42NDUtMi40NjVhNy4yNiA3LjI2IDAgMCAwLTIuNDY1LTEuNjk5Yy0uOTcxLS40MDYtMi4wMTUtLjYxMS0zLjA2OC0uNjAzLTEuMDk2IDAtMi4xMTguMjAyLTMuMDY4LjYwMy0uOTEyLjQwMy0xLjczNi45NjgtMi40NjUgMS42OTlhNy42NyA3LjY3IDAgMCAwLTEuNjQ1IDIuNDY1IDcuNCA3LjQgMCAwIDAtLjYwMSAzLjAxNHYxLjUzNGgxNS41NjF6Ii8+JiN4YTs8L3N2Zz4=";
libraryImageEntries.set(sapIdpImage,{name:'Identity provider',width:28,height:28,image:sapIdpImageData,url:sapIdpImageData,captionBelow:true,sourceSize:true});
const sapScimLabel='SAP Essentials: SCIM label';
const sapScimTemplate={name:'SCIM',width:38,height:16,parts:[
 [0,0,38,16,'SCIM','#f1ecff','#470BED','#470bed',10,false,true,true,null,true,2,{font:'Helvetica, Arial',radius:8,strokeWidth:1.5}],
]};
const sapIdpCaption='3rd party identity provider /\nidentity management';
// Draw.io v31.4.2 Sidebar-SAP.js HTTPS Protocol and the unnamed User Store entry.
const sapHttpsProtocol='SAP Essentials: HTTPS Protocol';
const sapUserStore='SAP Essentials: User Store and SCIM';
const sapHttpsBadge='SAP Essentials: HTTPS badge';
const sapUserStoreBadge='SAP Essentials: User Store badge';
const sapScimStoreBadge='SAP Essentials: User Store SCIM badge';
const sapHttpsBadgeTemplate={name:'HTTPS',width:48,height:16,parts:[
 [0,0,48,16,'HTTPS','#F5F6F7','#475E75','#475E75',10,false,true,true,null,true,2,{font:'Helvetica, Arial',radius:8,strokeWidth:1.5}],
]};
const sapUserStoreBadgeTemplate={name:'User Store',width:71,height:21.77,parts:[
 [0,0,71,21.77,'User Store','#edf8ff','#0070F2','#0070F2',11,false,false,true,null,true,2,{font:'Helvetica, Arial',radius:8,strokeWidth:1.5}],
]};
const sapScimStoreBadgeTemplate={...sapScimTemplate,width:38.01,parts:sapScimTemplate.parts.map(part=>[part[0],part[1],38.01,...part.slice(3)])};
const sapProtocolLayouts=new Map([
 [sapHttpsProtocol,{width:214,height:50,nodes:[[0,50],[94,0,sapHttpsBadge,sapHttpsBadgeTemplate],[214,8]],edges:[[0,1,sapHttpsIncoming],[1,2,sapHttpsOutgoing]]}],
 [sapUserStore,{width:71,height:132,nodes:[[0,0,sapUserStoreBadge,sapUserStoreBadgeTemplate],[16.495,90,sapScimStoreBadge,sapScimStoreBadgeTemplate],[35.995,132]],edges:[[0,1,sapStoreScim],[1,2,sapStoreOutgoing]]}],
]);
const diagramComposites=new Map([[sapHttpsBadge,sapHttpsBadgeTemplate],[sapUserStoreBadge,sapUserStoreBadgeTemplate],[sapScimStoreBadge,sapScimStoreBadgeTemplate],[sapScimLabel,sapScimTemplate],[sapSamlLabel,sapSamlLabelTemplate],[sapEssentialsCloud,sapEssentialsCloudTemplate],[sapWideDiagramTitle,sapWideDiagramTitleTemplate],...sapAnnotations,...sapEssentialsComposites,[sapLegend,sapLegendTemplate],[sapLegendShort,sapLegendShortTemplate],[sapDiagramTitle,sapDiagramTitleTemplate],...atlassianComposites,...atlassianAvatarSelects,...atlassianSingleSelects,...atlassianTables,...atlassianToggles,...atlassianDiscussions,...atlassianDatePickers,...atlassianGroupedButtons,...atlassianDropdownButtons,...atlassianFlags,...atlassianInlineDialogs,...atlassianInlineEdits,...atlassianModalDialogs,[atlassianErrorMessage,atlassianErrorMessageTemplate],[atlassianProgressTracker,atlassianProgressTrackerTemplate],[atlassianRadioGroup,atlassianRadioGroupTemplate],[atlassianInlineMessage,atlassianInlineMessageTemplate],[atlassianCheckboxGroup,atlassianCheckboxGroupTemplate],...bootstrapComposites]);
const diagramPrimitive=kind=>atlassianTemplate(kind)||bootstrapPrimitives.get(kind);
// Phone2 and Tab2 paths decoded from the pinned Android XML.
const androidDeviceGeometry={
 Phone2:[["path",{"d":"M0 36A36 36 0 0 1 36 0L164 0A36 36 0 0 1 200 36L200 354A36 36 0 0 1 164 390L36 390A36 36 0 0 1 0 354ZZM8 35L8 355L193 355L193 35Z"},"#ffffff"],["ellipse",{"cx":67,"cy":8,"rx":3,"ry":3},"#ffffff"],["rect",{"x":76,"y":366,"width":48,"height":14,"rx":6.0004},"#ffffff"],["rect",{"x":77,"y":7,"width":45,"height":5,"rx":2},"#ffffff"],["ellipse",{"cx":130,"cy":8,"rx":3,"ry":3},"#ffffff"],["ellipse",{"cx":140,"cy":8,"rx":3,"ry":3},"#ffffff"],["ellipse",{"cx":165,"cy":12,"rx":4,"ry":4},"#ffffff"],["path",{"d":"M8 35L8 355L193 355L193 35Z"},"none"]],
 Tab2:[["path",{"d":"M0 36A36 36 0 0 1 36 0L436 0A36 36 0 0 1 472 36L472 650A36 36 0 0 1 436 686L36 686A36 36 0 0 1 0 650ZM52 52L52 636L417 636L417 52Z"},"#ffffff"],["ellipse",{"cx":444,"cy":368,"rx":4,"ry":4},"#ffffff"],["path",{"d":"M5 41A30 30 0 0 1 32 12L442 12A30 30 0 0 1 469 41L469 647A30 30 0 0 1 439 677L32 677A30 30 0 0 1 5 647Z"},"none"],["path",{"d":"M267 12A5 5 0 0 1 272 7L396 7A5 5 0 0 1 401 12"},"none"],["path",{"d":"M267 677A5 5 0 0 0 272 682L396 682A5 5 0 0 0 401 677"},"none"],["path",{"d":"M52 52L52 636L417 636L417 52Z"},"none"]],
};
const androidDevices={
 'Android: Phone':{width:200,height:390,phone:true},
 'Android: Phone (landscape)':{width:390,height:200,phone:true,landscape:true},
 'Android: Tab':{width:472,height:686},
 'Android: Tab (landscape)':{width:686,height:472,landscape:true},
};
const androidControls=new Map([
 ['Action Bar',185,30,'','#1a1a1a',null,'#ffffff',2],
 ['Action Bar (Bright)',185,30,'','#e6e6e6',null,'#333333',2],
 ['Action Bar Landscape',320,30,'','#1a1a1a',null,'#ffffff',2],
 ['Action Bar Landscape (Bright)',320,30,'','#e6e6e6',null,'#333333',2],
 ['Button (Normal)',105.5,16.88,'Normal','#666666','#4d4d4d','#ffffff',1],
 ['Button (Focused)',105.5,16.88,'Focused','#666666','#999999','#ffffff',1],
 ['Button (Pressed)',105.5,16.88,'Pressed','#999999','#666666','#ffffff',2],
 ['Button (Focused, Disabled)',105.5,16.88,'Focused disabled','#333333','#4d4d4d','#666666',1],
 ['Button (Disabled)',105.5,16.88,'Disabled','#333333','#333333','#666666',1],
 ['Button (Normal, Bright)',105.5,16.88,'Normal','#e6e6e6','#e6e6e6','#333333',1],
 ['Button (Focused, Bright)',105.5,16.88,'Focused','#e6e6e6','#b3b3b3','#333333',1],
 ['Button (Pressed, Bright)',105.5,16.88,'Pressed','#b3b3b3','#e6e6e6','#333333',2],
 ['Button (Focused, Disabled, Bright)',105.5,16.88,'Focused disabled','#f4f4f4','#e6e6e6','#cccccc',1],
 ['Button (Disabled, Bright)',105.5,16.88,'Disabled','#f4f4f4','#f4f4f4','#cccccc',1],
].map(([name,width,height,label,fill,stroke,textColor,lineWidth])=>[
 'Android: '+name,{name,width,height,label,fill,stroke,textColor,lineWidth},
]));
const androidSelection=new Map([
 ['Android: Checkboxes',{title:'Checkboxes',prefix:'Setting',radio:false}],
 ['Android: Radiobuttons',{title:'Radiobuttons',prefix:'Option',radio:true}],
]);
// Android Keyboard artwork from the pinned android/android.xml stencil.
const androidKeyboardArtwork=[
 ["rect",0,0,174,100,0,"#000000","none"],
 ["rect",29,78,13.5,19,2.5002,"#333333","none"],
 ["path","M33.17 83.5A2.25 2.25 0 0 1 37.67 83.5L37.67 88A2.25 2.25 0 0 1 33.17 88Z","#ffffff","#ffffff"],
 ["path","M31.67 87.28L31.67 87.78A3.75 3.75 0 0 0 39.17 87.78L39.17 87.28M35.42 91.53L35.42 94.78M33.17 94.78L37.67 94.78","none","#ffffff"],
 ["rect",2,3,13.5,19,2.5002,"#999999","none"],
 ["rect",20,3,13.5,19,2.5002,"#999999","none"],
 ["rect",38,3,13.5,19,2.5002,"#999999","none"],
 ["rect",56,3,13.5,19,2.5002,"#999999","none"],
 ["rect",2,78,22,19,2.5004,"#333333","none"],
 ["rect",150,78,22,19,2.5004,"#333333","none"],
 ["rect",46.44,78,82.56,19,2.5004,"#999999","none"],
 ["rect",73,3,13.5,19,2.5002,"#999999","none"],
 ["rect",90,3,13.5,19,2.5002,"#999999","none"],
 ["rect",107,3,13.5,19,2.5002,"#999999","none"],
 ["rect",124,3,13.5,19,2.5002,"#999999","none"],
 ["rect",141,3,13.5,19,2.5002,"#999999","none"],
 ["rect",158,3,13.5,19,2.5002,"#999999","none"],
 ["rect",11,29,13.5,19,2.5002,"#999999","none"],
 ["rect",29,29,13.5,19,2.5002,"#999999","none"],
 ["rect",47,29,13.5,19,2.5002,"#999999","none"],
 ["rect",65,29,13.5,19,2.5002,"#999999","none"],
 ["rect",82,29,13.5,19,2.5002,"#999999","none"],
 ["rect",99,29,13.5,19,2.5002,"#999999","none"],
 ["rect",116,29,13.5,19,2.5002,"#999999","none"],
 ["rect",133,29,13.5,19,2.5002,"#999999","none"],
 ["rect",150,29,13.5,19,2.5002,"#999999","none"],
 ["rect",150,53.5,22,19,2.5004,"#333333","none"],
 ["rect",133,53.5,13.5,19,2.5002,"#999999","none"],
 ["rect",116,53.5,13.5,19,2.5002,"#999999","none"],
 ["rect",99,53.5,13.5,19,2.5002,"#999999","none"],
 ["rect",82,53.5,13.5,19,2.5002,"#999999","none"],
 ["rect",65,53.5,13.5,19,2.5002,"#999999","none"],
 ["rect",47,53.5,13.5,19,2.5002,"#999999","none"],
 ["rect",29,53.5,13.5,19,2.5002,"#999999","none"],
 ["rect",2,53.5,22,19,2.5004,"#333333","none"],
 ["path","M11 63L9 63L13 58L17 63L15 63L15 67L11 67ZM159 59L167 59L167 67L159 67L155 63Z","#ffffff","#ffffff"],
 ["path","M161 61L165 65M165 61L161 65","none","#333333"],
 ["rect",null,null,null,null,null,"none","#000000"],
 ["text",8,13,10,"#ffffff","Q"],
 ["text",27,13,10,"#ffffff","W"],
 ["text",44,13,10,"#ffffff","E"],
 ["text",62,13,10,"#ffffff","R"],
 ["text",80,13,10,"#ffffff","T"],
 ["text",97,13,10,"#ffffff","Y"],
 ["text",114,13,10,"#ffffff","U"],
 ["text",131,13,10,"#ffffff","I"],
 ["text",147,13,10,"#ffffff","O"],
 ["text",164,13,10,"#ffffff","P"],
 ["text",17,38,10,"#ffffff","A"],
 ["text",35,38,10,"#ffffff","S"],
 ["text",53,38,10,"#ffffff","D"],
 ["text",72,38,10,"#ffffff","F"],
 ["text",88,38,10,"#ffffff","G"],
 ["text",106,38,10,"#ffffff","H"],
 ["text",122,38,10,"#ffffff","J"],
 ["text",139,38,10,"#ffffff","K"],
 ["text",156,38,10,"#ffffff","L"],
 ["text",35,63,10,"#ffffff","Z"],
 ["text",53,63,10,"#ffffff","X"],
 ["text",72,63,10,"#ffffff","C"],
 ["text",88,63,10,"#ffffff","V"],
 ["text",106,63,10,"#ffffff","B"],
 ["text",122,63,10,"#ffffff","N"],
 ["text",139,63,10,"#ffffff","M"],
 ["text",12,88,10,"#ffffff","123"],
 ["rect",133,78,13.5,19,2.5002,"#333333","none"],
 ["path","M156 85L156 90L153 87.5Z","#ffffff","#ffffff"],
 ["path","M156 87.5L165 87.5L165 84","none","#ffffff"],
 ["text",139,88,10,"#ffffff","."],
 ["rect",null,null,null,null,null,"none","#000000"],
 ["text",169,5,5,"#333333","0"],
 ["text",151,5,5,"#333333","9"],
 ["text",134,5,5,"#333333","8"],
 ["text",117,5,5,"#333333","7"],
 ["text",100,5,5,"#333333","6"],
 ["text",83,5,5,"#333333","5"],
 ["text",66,5,5,"#333333","4"],
 ["text",48,5,5,"#333333","3"],
 ["text",30,5,5,"#333333","2"],
 ["text",12,5,5,"#333333","1"],
 ["rect",9,69.5,8,1,0,"#000000","#000000"],
];
const androidWidgets=new Map([
 ['Android: Indeterminate Progress Bar',{width:149,height:5}],
 ['Android: Indeterminate Spinner',{width:50,height:50}],
 ['Android: Keyboard',{width:185,height:100}],
]);
const androidProgress=new Map([
 ['Android: Progress Bar',{width:185,height:5,percent:60,buffer:80}],
 ['Android: Progress Scrubber Disabled',{width:185,height:16,percent:30,thumb:'disabled'}],
 ['Android: Progress Scrubber Focused',{width:185,height:16,percent:30,thumb:'focused'}],
 ['Android: Progress Scrubber Pressed',{width:185,height:16,percent:30,thumb:'pressed'}],
]);
const androidQuickscroll=new Map([
 ['Android: Quickscroll (Wide)',{width:58,height:320}],
 ['Android: Quickscroll (Narrow)',{width:6,height:320}],
]);
const androidDetailShapes=new Map([
 ['Android: Quick Contact',{width:150,height:165,fill:'#ffffff',labels:['Name','Item 1','Item 2'],positions:[[80,78*64/165],[12*160/150,126*64/165],[12*160/150,154*64/165]]}],
 ['Android: Scrollable Tab',{width:185,height:15,fill:'#444444',labels:['One','Tab Two','Tab'],positions:[[2*160/185,11.5*64/15],[80,11.5*64/15],[183*160/185,11.5*64/15]]}],
 ['Android: Scrollbars',{width:56,height:56,fill:'#999999',labels:[],positions:[]}],
]);
const androidSectionHeaders=new Map([
 ['Normal','#1a1a1a','#1a1a1a','#ffffff'],
 ['Pressed','#4d4d4d','#4d4d4d','#ffffff'],
 ['Activated','#33b5e5','#33b5e5','#ffffff'],
 ['Focused','#006699','#33b5e5','#ffffff'],
 ['Disabled focused','#006699','#33b5e5','#b3b3b3'],
 ['Disabled','#1a1a1a','#1a1a1a','#b3b3b3'],
 ['Normal, Bright','#ffffff','#ffffff','#4d4d4d'],
 ['Pressed, Bright','#f6f6f6','#f6f6f6','#4d4d4d'],
 ['Activated, Bright','#33b5e5','#33b5e5','#4d4d4d'],
 ['Focused, Bright','#99e5ff','#33b5e5','#4d4d4d'],
 ['Disabled focused, Bright','#99e5ff','#33b5e5','#b3b3b3'],
 ['Disabled, Bright','#ffffff','#ffffff','#b3b3b3'],
].map(([name,fill,stroke,textColor])=>['Android: Section Header ('+name+')',{width:168.8,height:16.88,label:name.split(',')[0],fill,stroke,textColor,lineWidth:1}]));
function progressValue(data,key,fallback){
 const raw=data?.find(([name])=>name===key)?.[1];
 const value=raw?.trim()?Number(raw):NaN;
 return Number.isFinite(value)?Math.max(0,Math.min(100,value)):fallback;
}
const androidMenus=new Map(['Dark','Bright'].map(theme=>{
 const dark=theme==='Dark';
 return ['Android: Menu bar ('+theme+')',{
  columns:1,rows:4,width:185,height:50,cellWorldFontSize:8,cellInset:12,cellFontFamily:'Arial',lineWidth:1,fill:dark?'#444444':'#ffffff',stroke:dark?'#888888':'#eeeeee',
  textColor:dark?'#ffffff':'#333333',cells:Array.from({length:4},(_,index)=>'Menu Item '+(index+1)),
 }];
}));
const androidBadges=new Map(['Focused','Normal','Pressed'].flatMap(state=>[40,60].map(size=>[
 'Android: Contact Badge '+state+' ('+size+')',{name:'Contact Badge '+state,size},
])));
const androidContextBars=new Map([
 ['Contextual Action Bar',185,'#002e3e','#ffffff'],
 ['Contextual Action Bar (Bright)',185,'#e6e6e6','#333333'],
 ['Contextual Action Bar Landscape',320,'#002e3e','#ffffff'],
 ['Contextual Action Bar Landscape (Bright)',320,'#e6e6e6','#333333'],
 ['Contextual Split Action Bar',185,'#002e3e','#ffffff',true],
 ['Contextual Split Action Bar (Bright)',185,'#e6e6e6','#333333',true],
 ['Contextual Split Action Bar Landscape',320,'#002e3e','#ffffff',true],
 ['Contextual Split Action Bar Landscape (Bright)',320,'#e6e6e6','#333333',true],
].map(([name,width,fill,textColor,split=false])=>['Android: '+name,{name,width,height:split?70:30,fill,textColor,split}]));
const androidSplitBars=new Map([
 ['Split Action Bar',185,'#1a1a1a','#ffffff'],
 ['Split Action Bar (Bright)',185,'#e6e6e6','#333333'],
 ['Split Action Bar Landscape',320,'#1a1a1a','#ffffff'],
 ['Split Action Bar Landscape (Bright)',320,'#e6e6e6','#333333'],
].map(([name,width,fill,textColor])=>['Android: '+name,{name,width,height:70,fill,textColor,split:true,firstLabel:'Split'}]));
const androidContextualText=template=>({Alignment:'Left',Left:34,Size:12,Font:'Arial',Bold:true,'Font Color':template.textColor==='#ffffff'?'#ffffff':'#000000'});
const androidBarTemplate=kind=>androidContextBars.get(kind)||androidSplitBars.get(kind);
const androidSpinners=new Map([
 ['Spinner Normal',null,'#999999'],
 ['Spinner Focused',null,'#33b5e5'],
 ['Spinner Disabled Focused','#207585','#999999','#33b5e5','#ffffff',true],
 ['Spinner Disabled Focused Bright','#ccf2ff','#cccccc','#88c5f5','#666666'],
 ['Spinner Pressed','#33b5e5','#aaeeff','#33b5e5','#ffffff'],
 ['Spinner Pressed Bright','#33b5e5','#666666','#33b5e5','#ffffff'],
].map(([name,fill,mark,stroke=mark,textColor,bold=false])=>[
 'Android: '+name,{width:fill?117:110,height:fill?28:10,fill,mark,stroke,textColor,bold},
]));
const androidSpinnerText=spinner=>({Size:12,Font:'Arial',Bold:spinner.bold,...(spinner.fill?{}:{Vertical:'Bottom',Bottom:-8}),...(spinner.textColor?{'Font Color':spinner.textColor}:{})});
const androidFinalShapes=new Map([
 ['Status bar (portrait)',183.57,15.825,'status','#000000','#ffffff'],
 ['Status bar (landscape)',320.087,15.825,'status','#000000','#ffffff'],
 ['Switch Off (Dark)',80,20,'off','#666666',null],
 ['Switch Off (Bright)',80,20,'off','#e6e6e6',null],
 ['Switch On (Dark)',80,20,'on','#666666',null],
 ['Switch On (Bright)',80,20,'on','#e6e6e6',null],
 ['Tab Bar Dark (Filled)',185,30,'tabs','#444444',null,'#ffffff','#0099cc'],
 ['Tab Bar Dark (Underlined)',185,30,'tabs','#444444',null,'#ffffff'],
 ['Tab Bar Bright (Filled)',185,30,'tabs','#eeeeee',null,'#666666','#44c5f5'],
 ['Tab Bar Bright (Underlined)',185,30,'tabs','#eeeeee',null,'#666666'],
 ['Textfield Disabled',174,30,'field',null,'#4d4d4d'],
 ['Textfield Normal',174,30,'field',null,'#999999'],
 ['Textfield Activated',174,30,'field',null,'#33b5e5'],
 ['Text Insertion Point',20,30,'caret',null,null],
 ['Text Selection Handles',168.8,42.2,'handles','#33b5e5','#0099cc'],
 ['Time Picker (Bright)',150,230,'time','#f7f7f7',null],
 ['Time Picker (Dark)',150,230,'time','#222222',null],
 ...['33b5e5','0099cc','aa66cc','9933cc','99cc00','669900','ffbb33','ff8800','ff4444','cc0000'].map(color=>['Color #'+color,50,50,'swatch','#'+color,null]),
].map(([name,width,height,type,fill,stroke,labelColor,activeFill])=>['Android: '+name,{width,height,type,fill,stroke,labelColor,activeFill}]));
const androidTabCaptions='Tab 1\nTab 2\nTab 3\nTab 4';
const androidStatusText={Size:10,Font:'Arial','Font Color':'#ffffff','Word Wrap':false};
function drawAndroidFinalShape(template,style,dimensions){
 const {type,width}=template;
 const group=svg('g',{opacity:style.opacity??1});
 const rect=(x,y,width,height,attrs)=>svg('rect',{x,y,width,height,...attrs});
 const text=(x,y,value,attrs={})=>{
  const label=svg('text',{x,y,fill:template.stroke,'font-size':17,'text-anchor':'middle',...attrs});
  label.textContent=value;return label;
 };
 const path=(d,attrs={})=>svg('path',{d,fill:'none',stroke:style.stroke,'stroke-width':2,...attrs});
 group.append(rect(0,0,160,64,{fill:'transparent'}));
 if(type==='swatch'){
  const w=dimensions?.width??width,h=dimensions?.height??template.height;
  group.append(rect(0,0,w,h,{class:'android-color-swatch',fill:style.fill,stroke:style.stroke,'stroke-width':style['stroke-width']??1,transform:'scale('+160/w+' '+64/h+')'}));
 }
 else if(type==='status'){
  const w=dimensions?.width??template.width,h=dimensions?.height??template.height;
  const icons=svg('g',{class:'android-status-bar',transform:'scale('+160/w+' '+64/h+')'});
  const marks=svg('g',{transform:'translate('+w+' '+h/2+')'});
  icons.append(rect(0,0,w,h,{fill:style.fill}),marks);
  marks.append(
   path('M-37 6V-5H-36V-6H-32V-5H-31V6Z',{fill:'#444444',stroke:'none'}),
   svg('circle',{cx:-55,cy:3,r:1,fill:style.stroke,stroke:style.stroke}),
   path('M-52 1A3.5 3.5 0 0 0 -58 1M-50 -1A6 6 0 0 0 -60 -1')
  );
  for(const [x,y,height] of [[-51,5,1],[-48,2,4],[-45,-1,7],[-42,-4,10],[-37,-2,8]])
   marks.append(rect(x,y,x===-37?6:2,height,{fill:style.stroke}));
  group.append(icons);
 }else if(type==='off'||type==='on'){
  const on=type==='on';
  const layer=svg('g',{class:'android-switch',transform:'scale(2 3.2)'});
  layer.append(rect(0,0,80,20,{fill:style.fill}),
   rect(on?41:1.5,1.5,37,17,{rx:17*.1176,fill:on?'#33b5e5':'#999999',stroke:'#cccccc','stroke-width':1}),
   text(on?58:18,10,on?'ON':'OFF',{fill:'#ffffff','font-family':'Arial','font-size':10,'dominant-baseline':'central'}));
  group.append(layer);
 }else if(type==='tabs'){
  const tab=svg('g',{class:'android-tab-bar',transform:'scale('+160/185+' '+64/30+')'});
  tab.append(rect(0,0,185,30,{fill:style.fill}));
  if(template.activeFill)tab.append(rect(46.25,0,46.25,30,{fill:template.activeFill}));
  tab.append(rect(46.25,27,46.25,3,{fill:'#33b5e5'}),
   path('M136.5 5V25',{stroke:template.labelColor,'stroke-width':1}));
  group.append(tab);
 }else if(type==='field'){
  const w=dimensions?.width??width,h=dimensions?.height??template.height;
  group.append(path('M0 '+(h*5/6)+'V'+h+'H'+w+'V'+(h*5/6),{class:'android-textfield',transform:'scale('+160/w+' '+64/h+')','stroke-width':style['stroke-width']??1}));
 }else if(type==='caret'){
  const caret=svg('g',{class:'android-text-insertion-point',transform:'scale(8 '+64/30+')'});
  caret.append(rect(0,10,20,20,{fill:'#0099cc'}),path('M10 0L20 10H0Z',{fill:'#33b5e5',stroke:'none'}));
  group.append(caret);
 }else if(type==='handles'){
  const w=dimensions?.width??width,h=dimensions?.height??template.height;
  const handles=svg('g',{class:'android-text-selection',opacity:.5,transform:'scale('+160/w+' '+64/h+')'});
  const top=h-22.5,bottom=h-15;
  handles.append(
   rect(15,0,Math.max(0,w-30),Math.max(0,top),{fill:style.fill}),
   path('M0 '+bottom+'L7.5 '+top+'L15 '+bottom+'ZM'+(w-15)+' '+bottom+'L'+(w-7.5)+' '+top+'L'+w+' '+bottom+'Z',{fill:style.fill,stroke:'none'}),
   rect(0,bottom,15,15,{fill:style.stroke}),
   rect(w-15,bottom,15,15,{fill:style.stroke})
  );
  group.append(handles);
 }else if(type==='time'){
  const art=svg('g',{class:'android-time-picker',transform:'scale('+160/150+' '+64/230+')'});
  art.append(
   rect(0,0,150,230,{fill:style.fill}),
   rect(0,0,150,50,{fill:template.fill==='#222222'?'#444444':'#ffffff'}),
   svg('circle',{cx:75,cy:125,r:65,fill:'#ffffff'}),
   svg('circle',{cx:22,cy:191,r:12,fill:'#ffffff'}),
   svg('circle',{cx:128,cy:191,r:12,fill:'#d6f0f9'}),
   path('M0 210H150',{stroke:'#dddddd','stroke-width':1}),
   svg('circle',{cx:125,cy:125,r:10,fill:'#d6f0f9'}),
   path('M75 125H115',{stroke:'#d6f0f9','stroke-width':1})
  );
  const labels=[
   [80,23,25,':08'],[101,20,6,'PM'],[22,192,8,'AM'],[128,192,8,'PM'],
   [75,74,8,'12'],[99,81,8,'1'],[118,98,8,'2'],[125,124,8,'3'],
   [118,149,8,'4'],[99,169,8,'5'],[75,174,8,'6'],[50,169,8,'7'],
   [32,149,8,'8'],[25,124,8,'9'],[32,98,8,'10'],[50,81,8,'11'],
   [75,220,6,'Done'],[57,23,26,'3','#33b5e6'],
  ];
  for(const [x,y,size,value,fill='#aaaaaa'] of labels)
   art.append(text(x,y,value,{fill,'font-size':size,'font-family':'Arial','dominant-baseline':'central'}));
  group.append(art);
 }
 return group;
}
function androidSelectionTable(template){
 return {columns:2,rows:4,cells:Array.from({length:4},(_,index)=>[template.prefix+' '+(index+1),index===2?'1':'0']).flat()};
}
function drawAndroidSelection(node,style){
 const {radio}=androidSelection.get(node.kind);
 const width=node.width??165,height=node.height??50;
 const group=svg('g',{class:'android-selection',transform:'scale('+160/width+' '+64/height+')'});
 const color=node.text?.['Font Color']||style.stroke;
 const stroke=style.stroke;
 group.append(svg('rect',{width,height,fill:style.fill,stroke:'none','pointer-events':'all'}));
 for(let row=0;row<4;row++){
  const middle=(row+.5)*height/4;
  const y=middle-.25;
  const selected=node.table.cells[row*2+1]==='1';
  const options={fill:'none',stroke,'stroke-width':style['stroke-width']};
  if(radio){
   group.append(svg('circle',{cx:5,cy:y,r:2.5,...options,fill:selected?color:'none'}));
  }else{
   group.append(svg('rect',{x:2.5,y:y-2.5,width:5,height:5,...options}));
   if(selected)group.append(svg('path',{d:'M6.5 '+(y-1.5)+'L4.5 '+(y+1.5)+'L3.75 '+(y+.5),...options}));
  }
  const caption=svg('text',{x:12,y:middle,fill:color,'font-size':node.text?.Size??8,'font-family':'Arial, sans-serif','dominant-baseline':'central'});
  caption.textContent=node.table.cells[row*2];group.append(caption);
 }
 return group;
}
const basicPartialRectangles={
 'Basic: Partial Rectangle (Left and Right)':'M0 0V64M160 0V64',
 'Basic: Partial Rectangle (Left)':'M0 0V64',
 'Basic: Partial Rectangle (Top and Left)':'M0 64V0H160',
 'Basic: Partial Rectangle (Right and Bottom)':'M160 0V64H0',
};
const miscOutlines={
 'Partial Rectangle (Top and Bottom)':'M0 0H160M0 64H160',
 'Partial Rectangle (Left and Right)':'M0 0V64M160 0V64',
 'Partial Rectangle (Open Top)':'M0 0V64H160V0',
};
const miscConnectors={
 'Isometric Edge 1':{width:50,height:100,isometric:true},
 'Isometric Edge 2':{width:50,height:100,isometric:true,vertical:true},
 'Manual Line':{width:50,height:50,path:'M5 59H146V8',head:'M146 4L131 14L146 11L159 14Z'},
 'Filled Edge':{width:60,height:40,path:'M5 49H130V5H153V63H5Z',solid:true},
 'Tapered Arrow':{width:60,height:40,path:'M7 53L135 12L128 9L155 5L145 23L142 17L21 62Z',solid:true},
 'Horizontal Elbow':{width:50,height:50,path:'M5 59H80V9H148',head:'M155 9L137 2L142 9L137 16Z'},
 'Vertical Elbow':{width:50,height:50,path:'M5 59V32H155V10',head:'M155 3L143 15L155 11L167 15Z'},
};
// draw.io 44dc33fb1ec64c9675b4346e667191a4e0de24de, stencils/clipart/Gear_128x128.png.
const miscGearImage='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGgAAAB6CAYAAABTAhYxAAAACXBIWXMAAAOKAAADigGnjPUfAAAAGXRFWHRTb2Z0d2FyZQB3d3cuaW5rc2NhcGUub3Jnm+48GgAAIABJREFUeF7dnXdQ1Oua5525W7dmZ6d2tm5N1dROqJrdrd1777lzzzEc9ZhzJifJUcQsiIqAohiOOWfFnBUViZKDZGhyhm4aGrrJOdPdzz7v+2taVOTtpEf841tleDs9n/4+7/PGngQAk753CWI8V7XxvGrzX29Zzmr7rYnZ4HsQwqmQVu2FvmJvqI33aC185X6hKOjQ/2A97lsQs8H3ICl/r3ywYh/0l3hDX+Fu6MnfAY3JO6Slb7Zn5r/xNWM9/rcUs8FEV/07z5NygS8MlH8IqDtnO3RlbYa21E1QFeHeVhjsdTvvzd5/YT3f1xazwURXT6F3xzDf77OAOtM3QEeKK7QlOUNN1BZZaejO/KJgvw2s5/1aYjaYyKqO3fEf8mpfGKw6wAb0zglaE+yhJdYa6iIc0VU7Osvf+r4seO3z/1iv8yXFbDCR1ZyxK15WvU9tQM1Ra6EpwgwkIWYgiNgs50d7V5aE+XgJcrb/jvWauhazwUTWUIXP8HC1v8aAGkONQBKsD+LXq6AtywOaM3YOVUbtiskP3PEz67V1JWaDiSpR/A4refVeGKo+pDWg+iA9kItOQW+eM3SkorPi7eSCcFdxcbD7MV6429+x3os2YjaYqOrM21Mjq/HXCaCmJDeQ1RylcDpSTKEj2Qza35lCa7wZiN7aDpe9dEzPf751Ges9aSJmA11LEOnzj+2lVxsLnrme4p00+T2rvSYSJG/9vUzgKx+uPaITQINVB6G/yB3aCZgkVKIptCWg4hFSnAm0xJhA41tz4Aeubc+/bxOQ89hNZ4NgZgNdSpB56Pc9gru9/RXHaXAa4tcPFzyxD027bvu/WI9VR5K03TflQj8Yrj2qNaD6CCuA+rPQmWpN4bQloNA5rXEIJ8YUWqJNsb0JNL81wcegwo2hLshUVnzXuDzzkqk9672yxGygS3VVBbQP8M9AN28bF5yMjdCRth5aEl2g5LltcXrAWkPWc6iivlLfHnntYZ0A6uDthKFKP2hLNFeAQcWaUTAtUaajwKCLQk2gIcQYGoKNQRJkhMWFEZRcXzUQ77dA4/THbKArdZRdFw8KL0FPrvsngNpT1mFOd8IgOEDVK+vWzADzQ7zdbv+F9ZxjSZjg9QNgcSCrO641IEmoMciwOOjOdoO2ETAxZhyYSALHFMGYQmMYwgkx4cC8QSEY8St0X6AR8E4skLHe83hiNtCFWosvVwzV3cDAeDIBtcbb0SDVBq8dyrllGpR62eTfWc8/IkHytd+15fgUg+gQAjqhNaCGeCwOak+ia8wxnZkjGDP8PzMOTAQqzJRzTTDqjQm6xhjBoF4inBdGIHpiAEl+c8tY73s8MRtoq+aCi1nD4jvQW7hLLUDN0ZbQFGkO9SGm8oI7hgXvzhus/Nxr1CYfsGvJPVI2ILgghaZ70F56ASSZB2BQ+KtWgPpLD0B/wS5MZwo4kWb03zkwppxrFGAkI2DQNfXPjaDumSEUnl8Csb4L5rFiNJ6YDbRRY+75KGnDA+gr3qMxoMYIkkKM8FtqAKX39ZrTLq7Zxwv/499WJxz+cxPvWGJ3xYU+aH4I0PYSoPU5QMsTFP69+T708i+BKGUvdBfvUxuQ+K0NgPg8tCfYUTDNbxFMOPZLCjhK17w24VwTaExdU/cM9dQQ3WMIKf7zOlkxYonZQFNJss8+kTY9hv4yXwTkpT2gEAPM72voqL45Y/ewtP4aQEcwp/agMQFB0x2AxgBMdZdB9M4bWjJ3qgyoLcMTi4NDCMaccw2BQ8CEmCpco4DzkgPDucaIghE9NoTKmyshznfebVacWGI20ET1macvSZuewUCFH6YJH50Cas3aBTLJJegr86PBVwUQNFwHkFwFufgSiFN8oD5h67iAmhCQVHgSutI3Ixh8D2EKOMEEjqnCNahAE4SDZTWB88SIgql9hHpgAFlH5mtVHIyI2UBdidJP+UmbX9DB3UD5Xp0Cak51B1nDNRgodoS+AgeQC/0RzmuVAQGCJWkL6s9Ac/ZeqH7rBu1pbp8AksS5gVyEbd6uRTAIJ5iDIwkicEzRNQiGpLTnCOepwjUEzEMDqEE4wjt6kOA7p4QVK1XEbKCOatJPbpK2BGLHfAQGK/frFFBj0haQN9xAOE7YcdsiIBvoxg6cBl0DQFB3EkCEA+aivSAIc4WmOEcloJ5CP3x+bwqnIdiMcw2BQ1zzUuEa2tcQ1xihawyoa2ruI5y7+lBwchHE+Myfy4qXKmI2UFW1KSfXSlteyodrTsAQ31+ngBoSNiKcABgoWY+BQzj5qDxb6M21BangAAdGQ0Ag+hWgFiu9SgJqHdSGoTPrL+CYxxGdg3CCuJQmeWmqSGkmCMcYXaOA89CQuqbmHnGOPlTf1ocUv7kdrHipKmYDVVSTdmKxtPmlXCo6je45rFNAkrj1IG+8jXA2onPsFHDsoDcHAfFsoSt3GxdwbQDVHITOPF9oy/LCPskdWqMd0DUEDg5WX3EpjcKhKc2Y629oSjPkXHNPn4NzSw/KLq2AOO+5AayYqSpmA5aEySemDTe/lMnwgw/X/KpTQJK4dQjnDgyWbUUwdhQMB4dTT7Yt9GTZ0qkYWmqrA0h0AtObP7Rle0MHgRLjgOMac841CIf0NRSOohB439+gHnKFQK0ipVVjn0PgCG6ugYyD86Th6//0N6y4qSpmg/FUnXLyfw81BUplDZdBKjqmU0ANsS4gI3DK3RGOPQcn1x7TGsLhETioLFSmLXRmoctqj6oEqKvkKLTx9uJre0Ab9jtN4RbQFIpgQi2wvzHnXPPaDF1D4JgiGC6lEedw/Y0RBUNSWg2Bc1sB58YaqLq2ChK8Zxex4qaOmA3G04Dk+aC86QbI6k/qFFBDjDNWa7dhsGIn9Oc7UEC9BE4OimevhNOdgUrHNIfqK/VFGLfGBNRddgbacvZDR5YntCU40uqsOWItwkEhGOKc93AQDDqH9DUUztOP+pv7hsr+Roj9TXUAgbMa+NdWQ97R+RC9Z/4cVtzUEbPBeOqrCejqKDkMHYW+OgPUFO8MUsktTFs46idw8lC5DqPgoDLtoTtTASfNDoUuSnMCmfCgElBP1UVoy8W+JWsntCdihRZtBS1RltCigNMcZqGE06jsb1DK/kZRDDwm/Y3RqP7GQNnfcHA451RdWQWpBxa0sGKmrpgNxlNduh8OJAIxMK44rnABSfp2GBQc0hhQc4ILDItv4uNxgJvvyAGicBzew8lSAEq34+Ck2kFnCgJKxrI7byd05PtBR/Zu6CTAY62wb0ERMJGWnzonGNPaG3TOaw4OSWniUc7hioFRcGh/o6/sbwgcPsKpvLISKi6ugPh9S2+xYqaumA1Y6hfd6pWLDyKkdVRdRc5Q984Neop91QJE9qUNia7BsPAwByfPcRQcByWcbgrHXgEHHZSCgJJtoSPJBjoSbaA9wRra4lHYjxE4LcQ5FI4lBwed00jhmFM4EmWlNpLW3vc3FM4DDk7NXQPa3wgU/Q3/+moKp4rAwcqtGNNbxv75feFeSzVaJvmcmA1Yqk0/4C5vew7DVc4fqL/UCeoS0RXYGbMAtSKggZrLmCKPUzj9FI6jAo4jwkFAWQ6cczJQafYK5yjgvLPFNEbg2GDH/x4OTWuRKCWckT4HFUScY65wDje+qX9mPGrwacjBucc5h8wOVAcgmJscnKqrHJxKhFNyciEUHp4LBYfmQKzP4gesmKkjZgNV1Fd7u39IgG4pchhT9ThCr4tDV+WNASgVB5/8C9iHncVxjhM6x4nC6cshgFDZjhQOBZPhgAXBKDgIpjOJcw+B0x5vo4BjrYCjcE44B2e0c5Rp7eWotPbEWDmf9uHgk1Rqa7hiQAGn8vIKCqf09GIo/HWuEhDvwDxZ+O6l/8aKmapiNlBFNUn7vWVNj/CbbjOumhKtQRBuD+3pm5WAeirOgLT+EsJB1+U7c4AIGOocAgeVqQCkgNOVYo/OsaPO6UBA1DkkrcWNck6UlSKtWb6HE2KhGOMo0lqg6SjnKNKaYoxTQwafijJagM4R3CRwVinhVFxaDuXnlkLR0XkfAMo/OAcSfBZmCRM8fhDGek5jxY4lZgNV1Su4MUBSWEeyJVMtCZZQGWQFHQVHsJy+Bf2FLu/h5KJ4owBROOgcktZGUlsycQ8CSkRACbacc0ZSmwKOMq0R94R8XBC8h1P3fFRaG4Fzn0tpQgUc/s1VCjiY0q6gcy4inAvLoOTEgjEB5R2YDdKqvfLhmiNQk+hVnhu4cS0rfl8cUHWcz8Hhulvcmr2Kakz1BDmWxf0FrtjvcHB6c5y4tKZIbT0ZjugcBaBUe0Vqs1M6ZwSOMq194JzPFwTiD/qc0WmNOAdT2u01NK3xbyCY6yuxlEY4l5dT51QgnNLTC6H4+PwxAeUjIFHIOpDX7OeGHoKDIEnZ2VkQ6HaOF2D996xYfhFARD2VV4bakjdBQ6ixyhoU3cDK7Ri6Bx1E4PAUgDC1dRP3fAyHpLYkzj0ETnucjdI5rUrnKPqdkUEoSWsIRzyyVDAaDl0qMOCWCigcBHMHU1rAakxrxDkI5yq65gqBs4w6p+zsYig+MX9cQHn7Z8FguQ9Iaw5RQHRtrMQbWjM8pKUvXeMyAxz+kxVPnQMSROw6NSi4BPWB+ipLFOZMp2j6CzYq3IOi/Y4jTW0U0Gg4pN9JtP2kYmsZGeuMpLWwj2YIRiY96QLbezjcUoE+l9YQjvAOgrmF/c3NleieETjLFHCWQtm5JVByaoFKgCpumQPdfjwKEK1mcz2gI3MzVAQ5VWfcsl731QAR9ZSeG24Md8R0sUpldRWfwiruAnUP1+8QOCOpTQEo+X1qU/Y7CKdtVMVGZwnI3BpNbeZ0LUfyZtQ4hy6yKfYNKJxT85DA0eOcc3s1prVV6B4Ec30FpjWEc5nAWYoDUQJnMZSeWYRltWqAcvfNgs6cnSAV7P8EUFf2FrqaS8aA1SF2Pbw7FjejL6z5718cUG/l2QFx/GYova2P38Dl+E1kq+qeMfZFT7FY8OCqtgyHUSU15x5lxZY4ut+xUk7hKGcJFHAaQxQLbWRWmk7foGtecLttRGRTxyN9TGsI54ECDnUOwqHOIXCWK5yzFMovLoHy8wTOQijBvkcdQIUnl4GMnPAbB1BboiO0YKquD7WQ5d02Tkk6ZzjziwDix3iukYlvQHsyBi/REurCzaHoriEUk7L04uJx1fDOB2SSgPeARvqekZI66X1q4/odK0W/Q1IbgWNBZ6apc2hqG713QLHj5rkhOgdT2mPS5+hxcO6RtLYK3bNKkdbwC3OdwEHXXObglJ1fhO5ZpBGg3L2/QEPcZpDy9zIBkc0qZIFSEmwIhXfW1GVdMLZjBl0dteYdqu4v34eArCig5jj8RkdjsN6aQQUOAnMurYGi01yK+FjFZxaDVHKPTg2NwOlMfd/vKGcK4j/udxDOWwu6uaMpTOEcuhJKdt0YK3fdEDiiZwZYsaFzHulhv7OG9j0tUfZ0XETSGgdnGVReJXCWoHvQORcWaw0od/8ckFZ6w0ApG1BtiDXUvrGH6nvmkOy3NIMZdFVVkej7d1LxdRyAOo0JSBKGfUCwCdS+NIL863qQdXwpfiDuQ42I/8IN5E0PMb05caltBNBIaiPzbHFWiklQDg43O036HTPFHgL8Bo7s8lRuJETnIJzaJ/q035G8tsQvAX6rK/dgab8VBot3wlCZFz6nM3WUrgHl+P4C/Gd2IKvyGROQJMoZ6t+uA9ELG3zuZZC6eQqkbpgMERtnJTADr6rqUnyeDQtPQkea9biA6l7jgDAQxxwYsLI7+pB5ahVk7l9APwRRH/8KDFYefj9L/W5kKkcxCRqngBONYCItlO7hdnqO3rNG4CCYFwSOPsKywOdyg+Gy3fh86/HP9tAajykxzJirKDEVtse7IihfLFR24L9ZQwWmOV0B4nnPhP6i3TBQspsCakneDJLYjSAOccJKEeOwYzqkb50CaQTOpsm6B9THPzPYV7hNLUDV2FHzsYKqwg4698IqSPVfDPnnTOjgtTvDFTqSbTg4iQSOFQcn1hL7HnROlAXdVNgcYc5tKgzh9khT55DN6y8NQfzcDNpjXWC4ZBcGfz32OyYguLMSnWlFRfZcjwCqebiaFizlF5Zg0WCMr7cJhsr34+ttgmrsR3UBqPiiPnTleEJj9EZ8PXP8vzmQ6TENMrZPg/RtU78cIEHcLiOZ+Cp0ZdpqDKgiYBWU46CQFBSkL+or8h4FCOHEW2JqQzgxBA5xz6gdn2HcyYIG5ckCQ+yDLNElG7CENqalcTkWIoKA5Tjesqe7gT4PiBuE5h+aDXzsl9qSXLG69MFye6nWgHh7ZkC+/3zI2jUdsnb+jK75+esAass/VEu2LXVl2mgNqOK5C3VQV6oDFgfWnHsSSDDX4rcZ4cRYKNxjRo9+cBvZEUywEXcm55UBgrLA6s6ZBrAMA06mZUhQ0rZNgbx9vyBsi88Cqry2FNOiPjTj+26KMqfvWxKGr52wUSeAsnfP+LqAKgO3/zfinp48Z50A6iw6DYMC7MuSyYk2K6V7WmMx6AQOOWlAThm8RTD00BQ6JwThvDFEQIYUDulryi8thhIMIPnwKW4/vdeGnyADg0KCPRpQXSCBYoYdNzo2BSvE+LVKQHWYNtvebQH+rTUTD5A4zeeVtOY4dJM9aloCKrttTKd9erI3oXsQTpIlFgeY2jBYLbEIJsZ81PkcExrc0YBIFdeTsQXBLIC0LVM+BKNQ6sbJNAjpW6dikKYjHD3ozrah61Y9uXb0M4wFqPaFMXSkekw8QAOC00MDpdt1Aqg+fg9IxQFYWiOcdwgmcS2FQ77pdAY8mhygMh0bEFZuXambIdN9+qdQ8MOSD02gETAZ26dSF2XumEYDN1ThxARUg6V6Y6QLjqWsJg6g6nhPS7n4IvTm2esE0HD9Hegr9kH3oHOSEE6iBe0vWIDIuKcTy9Ysz5lju4WAwQBkuCMUj5+x3c80SCRY5O+NIYYqASLvtz11J7fUMBEAtRcerBvi++oEUGXgOjof15lG9hisVRkQmW/rStmKH3wWwy0/05SWvXs68Lxm0IApA0fHKKoBqg20hIZwt28fkCDc4x9l4kvQX7xOJ4CUxUGKpcqAyKzBCBxV3MLbg1B8ODAkeCSIJJhZntgXPddXCVDV3TXQnOgOZRdXfNuAGjK8Q2S1v0JfoYPWgCrvm2Bx8AJ6cjapDIgcRSRweN6zVXYLCVae3yy6JJ3vz00vFR6ZSwOajcFTFVDlPQNoidv+bQMarD45NFS5TSeA6hO8ueIAxyaqAmoItoFcnzlqu6UAA1iAwSRBJcElQS4+sYA+hoyFOtPtsKR2QAAO0BzrgJCIyDlVG5QVlvfm3Gm/12bfLiBhoqeDXHwOBkocdQJouJ7MYvuqDijCDESP12rklqJf50HRsXm0DyHVGOnwS88uxDaz8e9L6fF9sn2ZHDruK9oN3TnudPdR+ztnfB+2SkC1D5d9u4A6i/3F0mpv3QB6vR6Lg+d0r7WqgJrCrDEgCzV2C1myJgPVsrOL6EQomQYqPDwHYS2b+ICqIzf9QS4+D4MVrjoB1FlyFgNyCrrSrVQGJAmy1cotZOKTzLmR5QSyrECWF0igy84un/iAmrK938pFh2Gw3ElrQPyn5vRkXG/eZtUBvV0LVdcNtXILhXJlKVRdQ91YRufgSPvy8xMa0KS/qU/Zd6K79MjgYOVWnQASv/Ol54C6MqxVBxThiB9+tlZuIaumfARDZrcFt1dA9Z2VUHpqIbZZOfEA1cT5ODZmHCjrLjkoHazyhyH+QeivOgTitF3QzluvFaBhyX0aCJUBYdlb99Raa7cIbiEUAubuShDeX0WrN/KYisvfFqAwt5kpY0Kpito9U5zql9aW49ffV+JLl2nJhgfypsm9N+QDSGuP0pN1zXn7oSFlM3RnqwdIGOoGcjL2yXZQHVC0E7pjkdZuEd5byW35QjC1j9eA6OkaqMDHVV5d/ZsDinf7CUIc/gJPLf8EgQ6Ts5VQikJ3/bMoaW9QY5pPR3euF3RmboKu7K30NEJvwU56hIRc60IOZpGNeGRLqxQ/jFxyGqDpPPRUHYe6JHdoTbVTCVBX6Tl8jtNYvdmoDKgxzEknbql9tBpETxDMMz2oe65HlxvIglzV9d8GUBK6JtzlP+GFzZ/ghe0P0peOk/NeusxYSrhMEsZ5uzZm+De1Z+6UtyU5QVuSI93I0JnuRk8gkCtTyN025M32l6KLKtBFfH960Ioce5SJT4G84SyFRDRcfwbqU/eAONbps4CEr9ZicfAK0+MWNQDZY8D1deKWOgLmhT7UvzSgC3xkHanqGgG6Gr98R74KoBT3qRDl9ld45fBn1A+y1y5Til+vn2HwcTab1F58vGig5hQI31pDY7QNtCU40DdDzu2QN9ZNXeShcNEeGCjbq3DRIeoiGXXRGSWg0WrO9QdhlBtIIs0/ACRJ2YvFwR16JEVVQK0xrjpzi5iAeW1I15Aago3ojHjJyfnQ+NaJbvvq4nlgFtiAsXDFTOCKsXDTCaAsHEzHbvoRgp3/DEFOP8iCXadUBG2YYTVeDYCAjhXLG07R44tDVS5QRw5bRdkrXLRB6aLefE+Fi3zoLskh6qIjShdB47kxIY2kP2HMNqgNtqCAhiUPYKDST3VA8dYYVBuduYVAIWtIZDacTLqSfy/FlDlY6U8/H7c1yh371M30i0oyS1OkFV1zqg80gPoXq6H65mK1AcVumSwP3TBFELxpxrj7sT8CdLRELjkB0mqXD9Sa7Qg10Zju0jbQE3E9eR70jfeV7KFnT7li4RC91ZAUC/KGsV00Wr2C09CUjamx7jL05jqqDKgFnU1SkK7cQu4XbXprQq+1JKU7ASx6Zkozw+cAtaB7mqO4bVqSN3ro5AVqASKTsWGbp+WxgHwCqK3w1xJZ3TEYrnQeU73FTlAb6wAN7zYqXOQ1ykUHFS46ji46PaaLBmrPQXvpWegsPYau8YW+fCd6jUsPluWqAiLHVHTlFjLRSmYjSNHRGmtORfq0PkXqVgVQ7aMVWKSotx6U5DEVQjb/MpsF5BNArQWHS6SiX2GwzIkpyTt7qI1zhd6iPWOW3CPFwmDdWWgvOwedZSdgUEA2ja+D/kJ75Y0h6gIiQdGVW8jFsKRPa0uwgPbEtRRk9d3VtOhRFVDlVdXOB40G9HbLtHYWjLEdlH+oTFpzhN7Bpqo6eQ4gxDFJe85uZck9UH0C2kvOQlf5KRgSHoDBCjcYLCXtFYeJtQBEgqwLt5DnIs9JnpscxexMtaTpsh3HcaoCItu7ys6qt+SdjsVB6JYZN1kwxnZQ3sGyYeEhekGeuurNd4C6WHvor7sDUvEZGBZspGmRbMKgrtMVIHSALtxCnpc8f2eaFb4e2W9njmlzBfaJx1UGRFJs8Wn1No3EbpsqDdk6S6NfTpnUmnugbEjgT1cTNRV0RYFM5M3dkfAFADVHmujELV0EDL5WdxZ36pw8X2OYtVqAyrDEV2dXD893JkRsmabx1cyTWnL2lw9W7adTNZrqiwOKNtPaLd2Z1tx1ADzuIkDyd+G9VVgE7VMZUF2gIRYU6p2we7djKoRu/WUpC8TnAfH8KkhF1plho7G+NKDOVGdopDe8a+4WegEgudKM3JyFfyapsq/4Vyxq7sJA6VEcgO9nAqq6uULtjYtRW6d2syCMDyh7XwWZHehItdZYXxxQugt0527T2C3kMkCyaZ6+jwI7mib7So5wlwAiIHJlmVx8BXoL9tFhxJgD1WhrOr2kDqB0r+kQvnXGQxaEcQE1Z/lWkG9N2zsrjfU1AJHxVmv8WrXdQl6XvIfBEkfoxwq0IdQIeooOAbQ+/QAQNFyjF/7JaslvNXhy1zaPAiR8aECrN3UAxW2fIg/dNlurn+CZ1JThU9mH45rWhLUa62sB6s7ZopZbBkoc6HsYKneiC4zEgT1FBwDaAj8LCMQ42K47hZ/DH98PAkrhAJFLLNQ53ZCzD8c+W6fxWQBYQkDeVb2Fu6E51kJjfXFAGRwgknrIqQdV3EJen7yPkRkRkhJ7i/YrrnBmAwLRMYBaLByKd+Eg2YDOnKsD6J3nFAjfPuuT2Wl1NakpfU9VT/4uaIwy11hfGlB3NgKqPkQBtaeuA3KZ7HhuGarkrkSTCvBxfBf6fN35vgAdoWoDao5ch+5ZpfYJu6htU/pYwVdFk5pSd1f15HpCA/k5Fg31pQG1v7PGFLWDcxBdBnGDnhxuy/HHbpHyucneoVInfA0H6MlzB7nkGgzyT6sNqD1xC1RcWq32GdUM7+kQsX3GS1bwVdGkxtRd/G6eB4hDTTXWlwZE01OeKwLypIDaU1xoSUwX1LIRVrY97WMInP4icpXmJhiqu8TdX9r8ACHcpjf/DlSeVhlQV7onVFxAOBfUvych3n2yPMx99j+wgq+KJjUm7+R3ZW2H+jfGGutrAGqLs0DXuFFA5Ap/MgdI9kmQcrgjzY3+W2eKM0An+bGNNxyEjwCB5DI66TwTUG/uXuxzVtFlcHVPeedg9Ra1faqIFXhVNakh2VPQmbEVRK+MNNbXAEQGpZ3k3Cr2QeQeUlI0kHUpsgRC9k+QSotchi5rDhwXkLzuDAyLrn0W0EDJIYRC7kpYrtE9Cck7p0CE+6xxV0nV0aSGJA9BZ9oWqH1hqLG+FiByPrUjxYHeyEFWct+nua10Bbgl1gZh7RoXEHGIVHAEZOLbnwAaqjoBFRf16JUwml5kEbN98gAr6OoIAblXd6RuAuFTA4319QCRn8m0pJOWZJFwrDRHTiCwAJHfbRgq9QN54z0lIGnNeai4YgCCAD2NbxrJ8JkOke4zwlhBV0eTCh67/F9hmFuqONJlqD7Igu6XVldfExA3B2dO09vn0lxfxVkmIBAdhYEiXwpIVncVKq+b0DuxybK6poASPH6Sh++Y8wdW0NXRB3+pfO10ojbMsVkW16UoAAAJN0lEQVQSZg2Ch2j1+2tUklqAcPzSm2WtHaAoM7ot7HNprjXOSSVAUOOPjtwK/ABzqL5nTDeiaAooz382xLhPlbACrq7G/MfCJ/bThSFOefVh9lLhU2OoJGdIxxETEIGTbAjdb+ZDx50fcezijxWZg8aAyGx2ayzZwbqObgkjmypHpznys82yhgefBdRfuA8kQQ5QepqU0MtBiHDovXVaACIOivNZ+IoVcHU17n8Kkpf8rvKV483aYIeOuiBLqLjFncb+WGMCwpH9QIoB9AbPhe77f4WORzOhNWgF/eVesu1qkH9YK0DkKpjWeOxzom1A/NoYGsOtoCXOkfvxDExzHekeHwAawoFqc/QWqLymRzfJ1zwwob/7Q1ZIyWYUXQDi+c+TRXgt/VdW0NURs8GIih/Zr6p+41hWF2wrq7qrD2XXVyqlBFSG45M0fRgInQN9j/4KXS/mQEeEHnS+I8FTnPkMNwVR9Da6L7s311ljQKOP4dO7esIs6OV9NQ/IZhKy+moEwzUBmPZ86MVFFVfJfgYLED01ohtPhHdX0t1BugREqrgE30XprFiqI2aDj5Vx3fIfKl86BtYE2ffUPjWD0ssrQFa4H4YjFsDg0x+h580C6I43gT5MYXQzfao1dt6WHwASB+P/V2NZKzypE0Cjr4IhFynVPzegq6VkK29doDXCMqebTWoeraabT74koDz/ufDWa8kCVhxVFbPBeCp+bGtfHeRQPRBjNjCc7QRD5a50108vFgM9OXbjAhKGOCsOb23QMSADuteA3r/zXI9uNCEbTr4WIDLVk+y7oJ4VO1XFbKCqegq2Nw9XblYZEJmB6Cg6haP6y98dIDKbHem12J0VM1XEbKCq6uLd/ijj78biwFllQMKXVlxfVLDtuwOUvnduX9iuJVr/VA2zgTpqTN0YKqvyUBlQLbmgKO0AvSPhewNElryjvRbdY8WMJWYDdTVQsmNwoHi9yoAEj41B1vgIxzK7vztAWXvnyMJ3LtGq7GY2UFeSBLekLt4WaEuxUQlQNbkmOdoTId2HzjSb7woQ2XYV77VAq7Kb2UBd9RftGCZXKZOxSTm6ozrInAmI/1AfBkW3oL9s/3cHiJxqCN36yzxW3D4nZgN1VB3hslFasZMGk+z8JEEjgaq4qwfFdwy4+z/HACR4oAdVr11B3vwEOtPtvxtAyZ5TIWLzFK3m55gN1FFH1pbmvhzXTwCR4JDzPJU3VkDuhZVQfl//E0BkTq+n/AIMVB39LgCl7Z4GbzdP7mDFjCVmA1XFf+P4b7IqLyC3JX4OEL1V98pS+oFzji2G7DP4bw/1lIDKH9qAvOUZjotcJjQgsmkkcstPvaHbtdu0SMRsoKoakze+GyreCu0YVFUAkQ9Z+Os84B2YC6kHFkHBpRVQcXMVtGQfgSHh2d8EUMWVJVB8arZWgLL2zoTorT8NhrnP1sm6ELOBqhoq85SRXy5RFxC5Boye4dw9HRJ3zIbM42uwL3oM3dmbvgogPsIpPTcHcg9OgUyfv0Cm/89QfHqORoB4fjMhZuuPwxEes/+dFS9VxWygimpiXH1klTvpOEYbQORivvTt04H+omTu9i8H6B7Zc4Cvf2waZO/7C/B+nQ6F15aBiFwTEGQMmYdmcifK1QCUe2AWxG77UYpwfmDFSx0xG6ii7rzt7QOFbjoBVHbfFcdE94Dcma1rQPyAxRjgGZDn/xfIOzoNim8ug8Zoc7p9ufGtGd3jRwAVB6yCgmO/qAwo79BsiNv+o+ztjtlzWbFSV8wGLFVHOf9JzveiS9i6ANRXdQXHQwd01gcJ72PfcnEWFB75KzpmKpTeWgrNiZbc3aSp3A9RfQyI7FTKODwb4SxiAio4MgfiPX6UR3rO1nof9lhiNmCpJX0Tb7h8G10d1RYQ76gevXm+M81BK0Cip+RHaedC6Ymf8Bv+kzzv1JzaumiLgcFSJ3o718g01HiAyrGq5B2eOS4g4p7EHQhn5yxnVpw0FbMBS9LKXfKBQhedAGpM8ccK7pzG46C6pzjWOosuOfajvODUL/WZJ+Yrp/x54X/827zn1h6CSOvqzixbJiDhE33IQHeUnFkwJqCi4/MgaedPELVrlhcrRtqI2WA81SdtOCnn76S7dbQG5DuHziT05G3TGFDF1XlDvFPzT6edWDzuieq0+1b/p+Dp2leiSMv+8QBV3F0DmQemfwroxAJI3v0TxOyadZIVI23FbDCeeovcu4crNuoEUNWLzSBruKvxXJz4lT7knZkfyXrPHyvjpum64sdm5eIw008A8e/rQcZRfJ8n5n4AKHXPZIjd/YvWSwmqiNngcxLGukyXC7yA5nUdABoQ3sTiwE9jQMK7i+WZpxb/M+t9f07JZw3+Z+Z14wdlD416RgOqvL0a0vymKwGl+06FOK+Zoazn05WYDT4nQbLDf5Ukb3jawdvYPVC0XitAhRfNaHHQleGgMaDii/N1dqLg3Tkj8+wrBgXld/TkBFDW8UWQd2QWZPpNg3ivGSmsx+tSzAaqqDpy3dqmFDd+V5arnPzuj7qAWrOPYXFwRuMFu/oXK4F3ZqHOO+v4UyZ/SDqpd413blVHss80SNwzvZj1GF2L2UAdVYc7/kEUsy68Ocmlj/xasEqAji4BecsL6M3fojGgypsLB1nvTVvF+C2ew2rzJcRsoKmq3jhtq492rmuJsZOLnul/FlBN2A6QSe5ovich2AgKzs9PZb2fiSpmA21V+tj6P2rCnJPEYXZD5NfnPwY0VH8Xi4N9GgMSPVwK2WcW63T+61sSs4EuVfnC7rDwtV2T6LkZlJ7GscVta7rtqjvLQWNApVcXNLFedyKL2eBLKP+B5WT+Cztea5CxrP3pQmgPXQ6dKRZqA5K8XgN55xacYb3eRBazwZdWfYjDneZAvb7mgCnQ8mQetEWsho4kC5UACe4sGmY9/0QXs8HXkuC1w79Kgm2ymx4tkjbcnALNzxZCS6TB5wGFG5OxTx7reSe6mA1+C1W/sjeTvDQTSwJmyiUBM6Dx+RKEYvwBIPGz5cA7u3gB67kmupgNfmvVvLS9JH6ypkd0eQrU35kNDYHLoRnTW8WNhRpd0jrRxGzwrajyme0/1QZapomw36m5MBkKLy96xHrM9yBmg29RCGt1+RMbnVy18q3r/wPP09u+wGzplAAAAABJRU5ErkJggg==';
const miscImages={
 'Image (Fixed Aspect)':{width:52,height:61,aspectLocked:true,outside:true},
 'Image (Variable Aspect)':{width:50,height:60,stretch:true,outside:true},
 Icon:{width:60,height:60,imageSize:48,frame:true,caption:'Icon',outside:true},
 'Label 1':{width:140,height:60,imageSize:42,frame:true,caption:'Label',alignment:'Left',bold:true},
 'Label 2':{width:120,height:80,imageSize:42,frame:true,caption:'Label',vertical:'Bottom',bold:true},
};
const miscTables={
 'Vertical List':{columns:1,rows:4,width:60,height:60,grid:false,frameless:true,leftAlign:true,cells:['Item 1','Item 2','Item 3','Item 4']},
 'Table 1':{columns:3,rows:3,width:180,height:120,cellWorldFontSize:16,rowPorts:true},
 'Table 2':{columns:3,rows:3,width:180,height:120,numbered:true,grid:false,cellWorldFontSize:12,rowPorts:true},
 'Table with Title 1':{columns:3,rows:3,width:180,height:150,titleHeight:30,cellWorldFontSize:16,rowPorts:true},
 'Table with Title 2':{columns:2,rows:3,width:180,height:120,titleHeight:30,columnWidths:[40,140],cellWorldFontSize:16,rowPorts:true,rowLines:false,leftAlignedColumn:1,cells:['1','Value 1','2','Value 2','3','Value 3']},
 'Cross-Functional Flowchart':{columns:4,rows:3,width:400,height:400,titleHeight:40,title:'Cross-Functional Flowchart',cellWorldFontSize:16,rowPorts:true,phaseHeaderHeight:40,columnWidths:[40,120,120,120],cells:['Actor 1','Phase 1','Phase 2','Phase 3','Actor 2','','','','Actor 3','','','']},
 'Table (Assets)':{columns:3,rows:5,width:280,height:160,header:true,fill:'#a7c942',stroke:'#98bf21',columnWidths:[93,94,93],rowHeights:[33,32,31,33,31],rowFills:[null,'#ffffff','#eaf2d3','#ffffff','#eaf2d3'],cellWorldFontSize:12,cells:['Title 1','Title 2','Title 3',...Array.from({length:12},(_,index)=>'Value '+(index+1))]},
 'Table (Borderless Cells)':{columns:3,rows:3,width:180,height:140,rowHeights:[47,46,47],cellWorldFontSize:12,numbered:true,grid:false,fillEnabled:false,stroke:'#c0c0c0'},
 'Table (Grid)':{columns:3,rows:3,width:180,height:140,rowHeights:[47,46,47],cellWorldFontSize:12,numbered:true,fillEnabled:false},
 'HTML Table 4':{columns:1,rows:3,width:180,height:180,header:true,fillEnabled:false,multiline:true,cellWorldFontSize:12,cells:['Title','Section 1.1\nSection 1.2\nSection 1.3','Section 2.1\nSection 2.2\nSection 2.3']},
};
const generalList={columns:1,rows:3,width:140,height:120,titleHeight:30,title:'List',grid:false,leftAlign:true,cells:['Item 1','Item 2','Item 3']};
const advancedList={...generalList,height:110,titleHeight:26,fillEnabled:false};
const entityRelationTables={
 'ER: Table 1':{columns:2,rows:4,width:180,height:150,titleHeight:30,columnWidths:[30,150],cells:['PK','UniqueID','','Row 1','','Row 2','','Row 3'],keyRowCount:1},
 'ER: Table 2':{columns:2,rows:4,width:180,height:150,titleHeight:30,columnWidths:[60,120],cells:['PK,FK1','Row 1','PK,FK2','Row 2','','Row 3','','Row 4'],keyRowCount:2},
 'ER: Table Row 1':{columns:2,rows:1,width:180,height:32,columnWidths:[30,150],cells:['','Row']},
 'ER: Table Row 2':{columns:2,rows:1,width:180,height:32,columnWidths:[30,150],cells:['FK','UniqueID']},
 'ER: Table Row 3':{columns:2,rows:1,width:180,height:32,columnWidths:[30,150],cells:['PK','UniqueID'],keyRowCount:1},
 'ER: List':{...advancedList,width:160,grid:false,leftAlign:true},
 'ER: List Item 1':{columns:1,rows:1,width:64,height:30,grid:false,frameless:true,leftAlign:true,cells:['Item']},
 'ER: List Item 2':{columns:2,rows:1,width:90,height:30,columnWidths:[30,60],grid:false,frameless:true,dashedDivider:true,leftAlign:true,cells:['','Item']},
 'ER: Entity with Attributes':{columns:1,rows:1,width:160,height:120,titleHeight:50,title:'Entity',grid:false,leftAlign:true,multiline:true,cells:['+Attribute1\n+Attribute2\n+Attribute3']},
 'ER: Hierarchy':{columns:2,rows:1,width:100,height:100,grid:false,hierarchy:true,cells:['main','sub']},
};
const isListShape=kind=>kind==='List'||kind==='Advanced List'||kind==='ER: List';
function tableTemplate(kind){
 return kind==='List'?generalList:kind==='Advanced List'?advancedList:Object.hasOwn(entityRelationTables,kind)?entityRelationTables[kind]:Object.hasOwn(miscTables,kind)?miscTables[kind]:androidMenus.get(kind)||null;
}
const miscSketches={
 'Rectangle Sketch':{geometry:'Rounded Rectangle',color:'#1ba1e2'},
 'Ellipse Sketch':{geometry:'Ellipse',color:'#990000'},
 'Diamond Sketch':{geometry:'Diamond',color:'#006600'},
};
let sketchPatternSequence=0;
const miscText={
 'Autosize Text':{name:'Text',width:60,height:30,text:{'Word Wrap':false}},
 'Autosize Title':{name:'Autosize Title',width:160,height:40,text:{Size:25,Bold:true,'Word Wrap':false}},
 Link:{name:'Link',width:60,height:40,text:{Underline:true,'Font Color':'#0000ee'},link:'https://www.draw.io'},
 'Curved Text':{name:'Curved Text',width:70,height:50},
 'Slanted Text Left':{name:'Text',width:100,height:60,transform:'skewY(30)'},
 'Slanted Text Right':{name:'Text',width:100,height:60,transform:'skewY(-30)'},
 'Slanted Text Top':{name:'Text',width:100,height:60,transform:'matrix(.866 -.5 .866 .5 0 0)'},
 Variable:{name:'%name% Text',width:80,height:20,data:[['name','Variable']]},
 Timestamp:{name:'%date{ddd mmm dd yyyy HH:MM:ss}%',width:160,height:20,text:{'Word Wrap':false}},
 'Unordered List':{name:'Value 1\nValue 2\nValue 3',width:100,height:80,text:{Alignment:'Left'}},
 'Ordered List':{name:'Value 1\nValue 2\nValue 3',width:100,height:80,text:{Alignment:'Left'}},
};
let curvedLabelSequence=0;
const timestampFormat=new Intl.DateTimeFormat('en-GB',{weekday:'short',month:'short',day:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
function miscLabelLines(node){
 let value=node.name;
 if(node.kind==='Variable'){
  const data=new Map(node.data||[]);
  value=value.replace(/%([^%]+)%/g,(token,key)=>data.get(key)??token);
 }else if(node.kind==='Timestamp'){
  const parts=Object.fromEntries(timestampFormat.formatToParts().map(({type,value})=>[type,value]));
  value=value.replaceAll('%date{ddd mmm dd yyyy HH:MM:ss}%',`${parts.weekday} ${parts.month} ${parts.day} ${parts.year} ${parts.hour}:${parts.minute}:${parts.second}`);
 }
 return value.split('\n').map((line,index)=>node.kind==='Ordered List'?`${index+1}. ${line}`:node.kind==='Unordered List'?'• '+line:line);
}
function curvedLabel(label,value,x,y,width,height){
 const id='misc-curve-'+(++curvedLabelSequence);
 const defs=svg('defs',{});
 defs.append(svg('path',{id,d:`M${x-width*.45} ${y+height*.28} Q${x} ${y-height*.78} ${x+width*.45} ${y+height*.28}`}));
 const textPath=svg('textPath',{href:'#'+id,startOffset:'50%','text-anchor':'middle'});
 textPath.textContent=value;label.append(textPath);return defs;
}
function miscTableCells(template){
 return template.cells?.slice()??Array.from({length:template.columns*template.rows},(_,index)=>template.numbered?'Value '+(index+1):'');
}
const dataFlowShapes=new Map([
 ['Start / End',80,30,'Rounded Rectangle'],
 ['Activity / Process / Entity / External Interactor',100,50,'Rectangle'],
 ['Decision / Entity Relationship',60,50,'Diamond'],
 ['Reference',30,30,'Ellipse'],
 ['Product / Result',100,50,'Parallelogram'],
 ['Order / Command',100,50,'Manual Input'],
 ['Information / Data Carrier / SOP',100,70,'Document'],
 ['Information/Data Carrier/SOP / Stop State',60,60,null,'M3 3H157L80 61Z'],
 ['Final Report / Archive',60,60,null,'M3 3H157L80 61Z M19 14H141'],
 ['Check',100,50,'Hexagon'],
 ['Check 2',100,50,null,'M22 2H138L158 32L138 62H22L2 32Z M138 2L117 32L138 62'],
 ['Data Process',30,30,'Ellipse'],
 ['Data Process / State',60,60,'Ellipse'],
 ['Multiple Process / Start State / Multi State',60,60,'Double Ellipse'],
 ['Stop State',60,60,'Ellipse'],
 ['Data Store',100,30,null,'M1 3H159 M1 61H159','Open Sides'],
 ['Data Store',100,30,null,'M159 3H1V61H159','Open Right'],
 ['Data Store with ID',100,30,null,'M159 3H1V61H159 M31 3V61'],
 ['Entity',100,50,'Swimlane/Container'],
 ['Object',120,120,'Cloud'],
 ['Oval Process',100,50,'Ellipse'],
 ['Data Store',60,80,'Cylinder/Database',null,'Cylinder'],
 ['External Entity',100,100,null,'M2 2H130L158 16V62H28L2 48Z M2 2L28 16H158 M28 16V62'],
 ['Loop',80,30,null,'M6 8Q6 1 14 1H146Q154 1 154 8V56Q154 63 146 63H14Q6 63 6 56Z M149 12L11 51'],
 ['Directional Connector',50,50,'Directional Connector'],
].map(([name,width,height,base,path,variant])=>[
 'DFD: '+name+(variant?' ('+variant+')':''),{name,width,height,base,path},
]));
const entityRelationShapes=new Map([
 ['List Item 3',60,24,'Horizontal Line',''],
 ['Entity',100,40,'Rectangle'],
 ['Entity (Rounded)',100,40,'Rounded Rectangle','Entity'],
 ['Weak Entity',100,40,'Double Rectangle','Entity'],
 ['Attribute',100,40,'Ellipse'],
 ['Key Attribute',100,40,'Ellipse','Attribute',{Underline:true}],
 ['Weak Key Attribute',100,40,'Ellipse','Attribute',{Underline:true}],
 ['Derived Attribute',100,40,'Ellipse','Attribute'],
 ['Multivalue Attribute',100,40,'Double Ellipse','Attribute'],
 ['Associative Entity',140,60,'Rectangle','Associative\nEntity'],
 ['Relationship',120,60,'Diamond'],
 ['Identifying Relationship',120,60,'Diamond','Relationship'],
 ['Cloud',100,60,'Cloud'],
 ['Note',100,100,'Note'],
].map(([name,width,height,base,label=name,text])=>['ER: '+name,{name,width,height,base,label,text}]));
const entityRelationEdges=new Map([
 ["Untitled Relation","plain","",""],
 ["Mandatory Participation (0:1)","plain","","1"],
 ["Mandatory Participation (0:N)","plain","","N"],
 ["Mandatory Participation (M:N)","plain","M","N"],
 ["Optional Participation (0:1)","dashed","","1"],
 ["Optional Participation (0:N)","dashed","","N"],
 ["Optional Participation (M:N)","dashed","M","N"],
 ["Recursive Relationship (0:1)","double","","1"],
 ["Recursive Relationship (0:N)","double","","N"],
 ["Recursive Relationship (M:N)","double","M","N"],
 ["0 to Many Optional","crow","","ERzeroToMany"],
 ["1 to Many","crow","","ERoneToMany"],
 ["1 Mandatory","crow","","ERmandOne"],
 ["1 to 1","crow","ERmandOne","ERmandOne"],
 ["1","crow","","ERone"],
 ["0 to 1","crow","","ERzeroToOne"],
 ["Many","crow","","ERmany"],
 ["Many to Many","crow","ERmany","ERmany"],
 ["1 Optional to Many Optional","crow","ERzeroToOne","ERzeroToMany"],
 ["1 Mandatory to Many Optional","crow","ERmandOne","ERzeroToMany"],
 ["1 Mandatory to 1 Optional","crow","ERmandOne","ERzeroToOne"],
 ["1 Mandatory to Many Mandatory","crow","ERmandOne","ERoneToMany"],
 ["1 Optional to Many Mandatory","crow","ERzeroToOne","ERoneToMany"],
 ["Many Mandatory to Many Mandatory","crow","ERoneToMany","ERoneToMany"],
 ["Many Optional to Many Mandatory","crow","ERzeroToMany","ERoneToMany"],
 ["Many Optional to Many Optional","crow","ERzeroToMany","ERzeroToMany"],
].map(([name,notation,start,end])=>['ER: '+name,{name,notation,start,end}]));
const iosIcons=new Map();
const iosDevices=new Map(iosDeviceRows.map(([name,width,height,parts])=>[
 'iOS UI: '+name,{name,width,height,viewWidth:width,viewHeight:height,parts},
]));
const iosMiscStencils=new Map([...iosSettingsArtwork,...iosMiscArtwork].map(([name,width,height,viewWidth,viewHeight,fill,stroke,lineWidth,parts])=>[
 'iOS UI: '+name,{name,width,height,viewWidth,viewHeight,fill,stroke,lineWidth,parts},
]));
const iosControls=new Map([
 ['iOS UI: Slider',{name:'Slider',width:150,height:28,position:20}],
 ['iOS UI: Download bar',{name:'Download bar',width:150,height:32,position:30,label:'Downloading 2 of 6'}],
 ['iOS UI: Adjust',{name:'Adjust',width:80,height:24}],
]);
const iosUtilityControls=new Map([
 ['iOS UI: URL',{name:'URL',width:165,height:12.5,fill:'#e0e0e0',layout:'url',fields:[['Address','draw.io']]}],
 ['iOS UI: Icon grid',{name:'Icon grid',width:175,height:280,fill:'#c0c0c0',layout:'grid',fields:[['Columns','3'],['Rows','3']]}],
 ['iOS UI: On-off button (On)',{name:'On-off button (On)',width:43.5,height:15,fill:'#38d145',layout:'switch',fields:[['State','On']]}],
 ['iOS UI: On-off button (Off)',{name:'On-off button (Off)',width:43.5,height:15,fill:'#38d145',layout:'switch',fields:[['State','Off']]}],
 ['iOS UI: Icon',{name:'Icon',width:40,height:36,fill:'#0080f0',layout:'icon',fields:[['Caption','Icon']]}],
 ['iOS UI: Page control',{name:'Page control',width:50,height:5,fill:'#222222',layout:'page',fields:[['Page','5']]}],
 ['iOS UI: Volume Control',{name:'Volume Control',width:160,height:14,fill:'#0680ff',layout:'volume',fields:[['Position','60']]}],
 ['iOS UI: Picker',{name:'Picker',width:175,height:160,fill:'none',layout:'picker',fields:Array.from({length:5},(_,i)=>['Item '+(i+1),'Item '+(i+1)])}],
]);
const iosAppBars=new Map([
 ['iOS UI: App Bar (portrait)',{name:'App Bar (portrait)',width:175,height:15}],
 ['iOS UI: App Bar (landscape)',{name:'App Bar (landscape)',width:280,height:15}],
]);
const iosAppBarCaptions=[['Carrier','CARRIER'],['Time','11:55PM'],['Battery','98%']];
const iosSegmentedBars=new Map([
 ['iOS UI: Horizontal button bar',{name:'Horizontal button bar',width:164,height:12.5,captions:['Item 1','Item 2','Item 3','Item 4']}],
 ['iOS UI: Select Bar',{name:'Select Bar',width:165,height:27,field:75,captions:['Select','Select All']}],
 ['iOS UI: Select Bar (2)',{name:'Select Bar',width:165,height:27,field:50,captions:['Select','Select All','Paste']}],
]);
const iosSearchPanels=new Map([
 ['iOS UI: Labels',{name:'Labels',width:164,height:20,fill:'#f6f6f8',captions:['Label','Label']}],
 ['iOS UI: Search Box',{name:'Search Box',width:164,height:20,fill:'#e0e0e0',inset:'#ffffff',ink:'#e0e0e0',captions:['Search']}],
 ['iOS UI: Search Box (2)',{name:'Search Box',width:164,height:20,fill:'#f6f6f6',inset:'#e4e4e4',ink:'#878789',captions:['Search']}],
]);
const iosMessagePanels=new Map([
 ['iOS UI: Status',{name:'Status',height:25,fill:'#f6f6f6',captions:['Updated Just Now','2 Unread']}],
 ['iOS UI: Message',{name:'Message',height:20,fill:'#f7f7f7',captions:['iMessage']}],
 ['iOS UI: Action Sheet',{name:'Action Sheet',height:115,fill:'#d2d3d5',captions:['Label','Label','Label','Label','Cancel']}],
 ['iOS UI: Action Sheet (2)',{name:'Action Sheet',height:115,fill:'#d2d3d5',tiles:true,captions:['Message','Mail','Open in App','Open Link','Cancel']}],
 ['iOS UI: Cell list',{name:'Cell list',height:120,fill:'#ffffff',listRows:6,markers:['#ff9501','#ff3b2f','#4cda64','#007aff','#5855d6','#8f8e94'],captions:Array(6).fill('Label')}],
 ['iOS UI: Cell list (2)',{name:'Cell list',height:120,fill:'#ffffff',listRows:3,captions:Array(6).fill('Label')}],
 ['iOS UI: Message (2)',{name:'Message',layout:'inbox',height:35,fill:'#ffffff',captions:['Peter Gilles','22:45','I just got a new friend','You know I wanted a dog. Yesterday I got a puppy ...']}],
 ['iOS UI: Message (3)',{name:'Message',layout:'conversation',height:100,fill:'#ffffff',captions:['Saturday 10:12 AM','Hey man, got a sec?','Hi Tim, of course, just give me a couple minutes to finish breakfast.','Read Friday']}],
 ['iOS UI: Alert',{name:'Alert',layout:'alert',width:120,height:70,fill:'#f6f6f8',captions:["A dialog text that notifies you of something of which you don't need to make a decision, just to acknowledge it by pressing the close button.",'Close']}],
 ['iOS UI: Dialog',{name:'Dialog',layout:'dialog',width:120,height:70,fill:'#f6f6f8',captions:['A dialog title','A dialog text that notifies you of something and you need to decide which action to take.','Action 1','Action 2']}],
 ['iOS UI: Action Dialog',{name:'Action Dialog',layout:'action-dialog',height:60,fill:'#a0a0a0',captions:['Action','Cancel']}],
]);
for(const [name,width,height,viewWidth,viewHeight,parts] of iosIconRows){
 const key='iOS Icon: '+name;
 iosIcons.set(iosIcons.has(key)?key+' (2)':key,{name,width,height,viewWidth,viewHeight,parts});
}
const iosKeyboards=new Map([
["iPhone Keyboard (letters)",174,100,"letters"],
["iPhone Keyboard (numbers)",174,100,"numbers"],
["iPhone Keyboard (symbols)",174,100,"symbols"],
["iPad 7''Keyboard (letters)",332,144,"letters"],
["iPad 7'' Keyboard (numbers)",332,144,"numbers"],
["iPad 7'' Keyboard (symbols)",332,144,"symbols"],
["iPad 10''Keyboard (letters)",442,192,"letters"],
["iPad 10'' Keyboard (numbers)",442,192,"numbers"],
["iPad 10'' Keyboard (symbols)",442,192,"symbols"],
["iPad 13''Keyboard (letters)",506,220,"letters"],
["iPad 13'' Keyboard (numbers)",506,220,"numbers"],
["iPad 13'' Keyboard (symbols)",506,220,"symbols"]
].map(([name,width,height,layout])=>['iOS UI: '+name,{name,width,height,layout}]));
const ios6Devices=new Map(ios6DeviceArtwork.flatMap((artwork,index)=>{
 const model=index===0?'iPhone':'iPad';
 return ['portrait','landscape'].map(orientation=>{
  const name=`${model} (${orientation})`,landscape=orientation==='landscape';
  return ['iOS6: '+name,{name,artwork,landscape,width:landscape?artwork.height:artwork.width,height:landscape?artwork.width:artwork.height}];
 });
}));
const ios6Backgrounds=new Map(ios6BackgroundArtwork.map(artwork=>{
 const name=`iPad background (${artwork.variant})`;
 return ['iOS6: '+name,{name,artwork,width:artwork.width,height:artwork.height,fill:artwork.fill,stroke:artwork.stroke}];
}));
const ios6ButtonBars=new Map([
 ['iOS6: Button bar',{name:'Button bar',width:165,height:50,textSize:8,textColor:'#666666',arrowX:145,arrowHeight:5,arrowWidth:1}],
 ['iOS6: Button bar (2)',{name:'Button bar',width:165,height:80,textSize:12,textColor:'#999999',arrowX:140,arrowHeight:12,arrowWidth:3}],
]);
const ios6ButtonBarData=[['Item 1','Item 1'],['Item 2','Item 2'],['Item 3','Item 3'],['Item 4','Item 4'],['Selected row','2']];
const ios6HorizontalGroup={name:'Button group, horizontal',width:165,height:12.5,textSize:8,textColor:'#999999',horizontal:true};
const ios6Pins=new Map([
 ['Green','#00dd00','#004400','#006600'],['Red','#dd0000','#440000','#660000'],
 ['Blue','#ccccff','#0000ff','#000066'],['Yellow','#ffff00','#888800','#999900'],['Orange','#ffa500','#885000','#997000'],
].map(([color,fill,bottom,stroke])=>[`iOS6: Pin (${color})`,{name:'Pin',width:10,height:25,fill,bottom,stroke}]));
const ios6AppBars=new Map(ios6AppBarArtwork.map(artwork=>{
 const name=`App bar (${artwork.orientation})`;
 return ['iOS6: '+name,{name,artwork,width:artwork.width,height:artwork.height,captions:[['Carrier','CARRIER',18,'start'],['Time','11:55PM',artwork.width/2-2.5,'middle']]}];
}));
const ios6TopBars=new Map(ios6TopBarArtwork.map(artwork=>{
 const unlocked=artwork.name==='Top bar';
 const captions=[['Carrier','CARRIER',18,'start']];
 if(unlocked)captions.push(['Time','11:15AM',85,'middle']);
 return ['iOS6: '+artwork.name,{name:artwork.name,artwork,width:175,height:15,captions,captionColor:'#cccccc',captionSize:7.5,opacity:unlocked?50:100}];
}));
const ios6Navigation=new Map(ios6NavigationArtwork.map(artwork=>{
 const {name,width,height,caption,x}=artwork;
 const input=name==='Text input';
 const captions=caption?[['Text',caption,x,input?'start':'middle']]:[];
 return ['iOS6: '+name,{name,artwork,width,height,captions,captionY:7.5,captionColor:input?'#222222':'#ffffff'}];
}));
const ios6Selections=new Map([
 ['iOS6: Radio buttons',{name:'Radio buttons',width:165,height:50,choice:'Option',type:'radio'}],
 ['iOS6: Checkboxes',{name:'Checkboxes',width:165,height:50,choice:'Setting',type:'checkbox'}],
]);
const ios6Forms=new Map([
 ['iOS6: Combobox',{name:'Combobox',artwork:ios6FormArtwork[0],width:58,height:15,captions:[['Text','Option 1',4,'start']],captionY:7.5,captionColor:'#666666'}],
 ['iOS6: On-off button',{name:'On-off button',artwork:ios6FormArtwork[1],width:43.5,height:15,captions:[['State','ON',14.75,'middle']],captionY:7.5,captionColor:'#ffffff'}],
 ['iOS6: Password field',{...ios6Navigation.get('iOS6: Text input'),name:'Password field',captions:[['Text','********',4,'start']]}],
]);
const ios6Dialogs=new Map([
 ['iOS6: Alert Box',{name:'Alert Box',width:150,height:100,body:'Alert description text\ndescription text second line',buttons:['Button']}],
 ['iOS6: Dialog Box',{name:'Dialog Box',width:150,height:100,body:'Dialog question text\nquestion text second line',buttons:['Cancel','OK']}],
]);
const ios6LegacyIcons=new Map(ios6IconArtwork.map(artwork=>{
 const {name,width,height,caption}=artwork;
 const captions=caption?[['Text',caption,width/2+20.5,'middle']]:[];
 return ['iOS6: '+name,{name,artwork,width,height,captions,captionY:25,captionSize:13,captionColor:'#cccccc'}];
}));
const ios6Keyboards=new Map(['letters','numbers','symbols'].map(layout=>{
 const name=`Keyboard (${layout})`;
 return ['iOS6: '+name,{name,width:174,height:100,layout}];
}));
const ios6Locations=new Map(ios6LocationArtwork.map(artwork=>{
 const {name,width,height}=artwork;
 const captions=name==='Location bar'?[['Text','5th Street Music Store',5,'start']]:[];
 return ['iOS6: '+name,{name,width,height,artwork,captions,captionY:12.5,captionSize:9.5,captionColor:'#ffffff'}];
}));
const ios6CaptionedArtwork=new Map([...ios6CallArtwork,...ios6OptionArtwork].map(artwork=>{
 const {name,width,height,labels}=artwork;
 const captions=labels.map(([label,x,y,size,color,bold],i)=>[
  name==='Call buttons'&&i===0?'Phone number':'Caption '+(i+1),label,x,'middle',y,size,color,bold,
 ]);
 return ['iOS6: '+name,{name,width,height,artwork,captions}];
}));
const ios6Media=new Map(ios6MediaArtwork.map(artwork=>{
 const {name,width,height}=artwork;
 const captions=name==='URL bar'?[['Title','Page title',87.5,'middle',6,8,'#222222'],['Address','https://www.draw.io/',8,'start',19,8,'#222222'],['Cancel','Cancel',153,'middle',19,8,'#ffffff']]:[];
 return ['iOS6: '+name,{name,width,height,artwork,captions}];
}));
const ios6Progress=new Map([
 ['iOS6: Slider',{name:'Slider',width:150,height:10,position:20,thumb:true}],
 ['iOS6: Progress bar',{name:'Progress bar',width:150,height:10,position:40}],
 ['iOS6: Cloud progress bar',{name:'Cloud progress bar',width:150,height:10,position:20,cloud:true}],
 ['iOS6: Download bar',{name:'Download bar',width:174,height:30,position:30,label:'Downloading 2 of 6'}],
]);
// draw.io 44dc33fb1ec64c9675b4346e667191a4e0de24de, Sidebar-Ios.js / mxMockupiOS.js
const ios6ScreenControls=new Map([
 ['iOS6: Screen name bar',{name:'Screen name bar',width:174,height:25,fill:'#000000',stroke:'none',type:'bar',fields:[['Text','Screen Name']]}],
 ['iOS6: Icon grid',{name:'Icon grid',width:150,height:150,fill:'#ffffff',stroke:'#000000',type:'grid',fields:[['Columns','3'],['Rows','3']]}],
 ['iOS6: Copy',{name:'Copy',width:40,height:27.5,fill:'#000000',stroke:'#000000',type:'copy',fields:[['Text','Copy']]}],
 ['iOS6: Copy Area',{name:'Copy Area',width:60,height:80,fill:'#000000',stroke:'#000000',type:'area',fields:[['Text','Copy'],['Area color','#2266ff'],['Area opacity','30']]}],
 ['iOS6: Home page control',{name:'Home page control',width:50,height:5,fill:'#666666',stroke:'#cccccc',type:'home',fields:[['Active indicator','1']]}],
 ['iOS6: Page control',{name:'Page control',width:50,height:5,fill:'#666666',stroke:'#cccccc',type:'page',fields:[['Active indicator','1']]}],
]);
const kubernetesStencils=new Map([false,true].flatMap(labeled=>
 kubernetesArtwork.map(([id,name,tags,label,labelY,boxes,glyph])=>[
  'Kubernetes: '+name+(labeled?' (labeled)':''),
  {name,tags:id+' '+tags,label:labeled?label:'',labelY,box:boxes[Number(labeled)],glyph},
 ])));
const kubernetesColors={fill:'#2875e2',stroke:'#ffffff'};
const kubernetesAnchors=[[.005,.63],[.1,.2],[.9,.2],[.5,0],[.995,.63],[.72,.99],[.5,1],[.28,.99]];
const sitemapStencils=new Map(sitemapArtwork.map(([id,name,tags,icon])=>[
 'Sitemap: '+name,{name,tags:id+' '+tags,icon},
]));
const sitemapColor='#0079d6';
const mockupButtonFields=Array.from({length:4},(_,i)=>['Button '+(i+1),'Button '+(i+1)]);
const mockupButtons=new Map([
 ['Button',{width:150,height:50,fill:'#008cff',fields:[['Text','Button Text'],['Style','Round']]}],
 ['Formatted Button',{width:150,height:50,fill:'#008cff',fields:[['Main Text','Main Text'],['Sub Text','Sub Text'],['Style','Round']]}],
 ['Horizontal Button Bar',{width:500,height:50,fill:'#ffffff',bar:'horizontal',fields:[...mockupButtonFields,['Selected button','1']]}],
 ['Vertical Button Bar',{width:120,height:200,fill:'#ffffff',bar:'vertical',fields:[...mockupButtonFields,['Selected button','1']]}],
 ['On-off button',{width:150,height:50,fill:'#ffffff',stroke:'#999999',toggle:true,fields:[['State','On'],['On text','ON'],['Off text','OFF']]}],
].map(([name,template])=>['Mockup Buttons: '+name,{name,stroke:'#666666',...template}]));
const mockupTabs=[['Tab 1','Tab 1'],['Tab 2','Tab 2'],['Tab 3','Tab 3'],['Selected tab','2']];
const mockupContainers=new Map([
 ['Video Player',300,200,'VideoPlayer',[['Position','20']]],
 ['Accordion',100,220,'accordion',[...Array.from({length:4},(_,i)=>['Group '+(i+1),'Group '+(i+1)]),['Expanded group','3']]],
 ['Browser Window',550,380,'BrowserWindow',[['Tab','Page 1'],['Address','https://www.draw.io']]],
 ['User, Male',100,100,'UserMale',[]],
 ['User, Female',100,100,'UserFemale',[]],
 ['Group',150,200,'group',[['Title','Group']]],
 ['Window',550,380,'Window',[['Title','Window Title']]],
 ['Horizontal Tab Bar',400,200,'horizontal',mockupTabs],
 ['Vertical Tab Bar',400,200,'vertical',mockupTabs],
 ['Dialog Box',250,140,'dialog',[['Title','Dialog Title'],['Message','Some default\ndialog\ntext.'],['Cancel','Cancel'],['OK','OK']]],
 ['Dialog Box',250,160,'message',[['Title','Message Title'],['Message','Some default\nmessage\ntext.'],['OK','OK']]],
].map(([name,width,height,type,fields])=>[
 'Mockup Containers: '+name+(type==='message'?' (message)':''),{name,width,height,type,fields},
]));
const mockupContainerColors={fill:'#ffffff',stroke:'#666666'};
const numberedFormFields=(prefix,count)=>Array.from({length:count},(_,i)=>[prefix+' '+(i+1),prefix+' '+(i+1)]);
const mockupForms=new Map([
 ['Checkbox',105,24,'checkbox',[['Option 1','Option 1'],['Checked','']]],
 ['Checkboxes',150,120,'checkbox',[...numberedFormFields('Option',4),['Checked','3']]],
 ['Radiobutton',105,24,'radio',[['Setting 1','Setting 1'],['Selected','0']]],
 ['Radiobutton Group',150,120,'radio',[...numberedFormFields('Setting',4),['Selected','3']]],
 ['Color Picker',40,40,'color',[['Color','#aaddff']]],
 ['Combo Box',150,30,'combo',[['Text','Option 1']],'#ddeeff'],
 ['Spinner',150,60,'spinner',[['Value','100']],'#aaddff'],
 ['Menu Bar',540,30,'menu',['File','Edit','Options','Tools','Window','Help'].map((name,i)=>['Item '+(i+1),name])],
 ['Horizontal Slider',150,30,'slider',[['Position','20']]],
 ['Vertical Slider',30,150,'slider',[['Position','20']]],
 ['List Box',150,200,'list',[['Title','Title'],...numberedFormFields('Item',4),['Selected','3']]],
 ['Password Field',150,30,'password',[['Text','********']]],
 ['Horizontal Splitter',350,10,'splitter',[]],
 ['Vertical Splitter',10,350,'splitter',[]],
 ['Wedge Bar',230,30,'wedge',mockupTabs],
 ['Formatting Toolbar 1',136,31,'toolbar1',[]],
 ['Formatting Toolbar 2',235,31,'toolbar2',[]],
 ['Formatting Toolbar 3',176,38,'toolbar3',[]],
 ['Search Box',150,30,'search',[['Text','Search']]],
 ['Sign In',200,300,'SignIn',mockupFormComposites.SignIn.filter(cell=>cell.field).map(cell=>[cell.field,cell.value])],
 ['Calendar',160,175,'Calendar',[['Month','October 2014'],['Selected day','24']]],
 ['Email',400,300,'Email',mockupFormComposites.Email.filter(cell=>cell.field).map(cell=>[cell.field,cell.value])],
].map(([name,width,height,type,fields,fill='#ffffff'])=>[
 'Mockup Forms: '+name,{name,width,height,type,fields,fill,stroke:'#999999'},
]));
const mockupGraphics=new Map([
 ['Bar Chart',400,200,'bar',[['Series 1','75,60,95'],['Series 2','85,65,80']]],
 ['Column Chart',400,200,'column',[['Series 1','75,60,95'],['Series 2','85,65,80']]],
 ['Line Chart',400,200,'line',[['Series 1','0,35,40,65'],['Series 2','0,50,26,76']]],
 ['Pie Chart',200,200,'pie',[['Values','10,20,35'],['Colors','#e0e0e0,#d0d0d0,#c0c0c0,#b0b0b0,#a0a0a0']]],
 ['Icon Placeholder',50,50,'icon',[]],
 ['Icon Grid',200,200,'grid',[['Columns','3'],['Rows','3']]],
 ['Bubble Chart',400,200,'bubble',[['Series 1','40 55 14,10 20 10,70 30 22'],['Series 2','15 75 19,48 30 12,74 83 10']]],
 ['Gauge',100,100,'gauge',[['Position','25'],['Title','CPU[%]'],['Minimum','0'],['Maximum','100']]],
 ['Plot Chart',400,200,'plot',[['Squares','20 20,30 35,60 56,85 10'],['Triangles','8 35,58 15,72 8'],['Diamonds','32 72,92 55,81 63,51 30']]],
 ['Gantt Chart',600,300,'gantt',[
  ['Number heading','#'],['Task heading','Task'],['Start heading','Start'],['Effort heading','Effort'],
  ['Week 1','20//10//2014'],['Week 2','27//10//2014'],
  ...[...'MTWTFSSMTWTF'].map((day,i)=>['Day '+(i+1),day]),
  ...Array.from({length:4},(_,i)=>[
   ['Number '+(i+1),String(i+1)],
   ['Task '+(i+1),'Task '+(i+1)],['Start '+(i+1),'20//10//2014 8:00 AM'],['Effort '+(i+1),'40h'],
   ['Bar '+(i+1),['10 130','10 40','40 100','100 70'][i]],
  ]).flat(),
 ]],
 ['Map',250,250,'map',[
  ['strokeColor2','#000000'],['strokeColor3','#d87146'],['fillColor2','#ffffff'],['fillColor3','#ffca8c'],
  ['fillColor4','#d87146'],['fillColor5','#b2d8ad'],['fillColor6','#ffffff'],
 ]],
].map(([name,width,height,type,fields])=>[
 'Mockup Graphics: '+name,{name,width,height,type,fields,fill:'#ffffff',stroke:type==='pie'?'#008cff':'#999999',lineWidth:type==='pie'?2:1},
]));
const mockupMarkupPaths={
 scratch:'M7.6 9.5C7.6 9.5 57.8 -4.5 37.2 5C16.8 14.5 -9.2 25.1 14.4 20.8C38.2 16.4 104.4 -9 73.2 6.2C42 21.5 -18.8 38 21.6 30.4C61.8 22.8 146 -12.6 108.8 9.6C71.6 31.9 -33.6 59.2 21.6 47.6C76.4 36 194.4 -13.8 155.8 11.4C117 36.5 -24 68.8 14.2 63.9C52.4 59 234.8 1.2 187.2 23.8C139.8 46.2 -43.2 85.5 17 80.6C77.2 75.8 237 26 187 53.4C137 80.8 -37.2 94 47.2 89.5C131.8 85 219 60.8 181 76.9C143 93 57.2 96.2 132.2 93.1',
 cross:'M20 0L100 40L180 0L200 10L120 50L200 90L180 100L100 60L20 100L0 90L80 50L0 10Z',
};
const mockupMarkup=new Map([
 ['Horizontal Curly Brace',100,20,'brace'],
 ['Vertical Curly Brace',20,100,'brace',true],
 ['Horizontal Line',100,20,'line'],
 ['Vertical Line',20,100,'line',true],
 ['Scratch Out',200,100,'scratch'],
 ['Red X',200,100,'cross'],
].map(([name,width,height,type,vertical])=>[
 'Mockup Markup: '+name,{name,width,height,type,vertical,fill:type==='cross'?'#ff0000':'none',
  stroke:type==='cross'?'none':'#999999','stroke-width':type==='scratch'?4:1},
]));
const mockupMisc=new Map([
 ['Help Icon',32,32,'Help',null,'none','none'],
 ['Playback Controls',250,30,'PlaybackControls'],
 ['Progress Bar',200,20,'Progress',80,'#cccccc','none'],
 ['Shopping Cart',50,50,'ShoppingCart'],
 ['Rating',225,30,'Rating',null,'#ffff00'],
 ['Mail',100,60,'Mail'],
 ['Volume Slider',250,30,'VolumeSlider',80,'#cccccc'],
 ['Edit Icon',50,50,'Edit'],
 ['Print Icon',50,50,'Print'],
 ['Share Icon',50,50,'Share'],
 ['Trashcan Icon',50,50,'Trashcan'],
 ['Copyright',25,25,'Copyright'],
 ['Registered',25,25,'Registered'],
 ['Volume',25,25,'Volume'],
].map(([name,width,height,type,position,fill='#ffffff',stroke='#999999'])=>[
 'Mockup Misc: '+name,{name,width,height,type,fill,stroke,lineWidth:['Edit','Print','Share','Trashcan','Copyright','Registered','Volume'].includes(type)?2:1,
  fields:position!=null?[['Position',String(position)],['Progress color',type==='Progress'?'#99ddff':'#ddeeff']]:
   type==='Rating'?[['Grade','4'],['Scale','5'],['Symbol','Star'],['Empty symbol color','#ffffff']]:
   type==='PlaybackControls'?[['Outline color','#99ddff'],['Symbol color','#ffffff'],['Outline stroke','none'],['Symbol stroke','none']]:
   type==='Help'?[['Face color','#cccccc'],['Outline color','#666666'],['Symbol color','#2c457e']]:[]},
]));
for(const vertical of [false,true])for(const facing of ['down','up']){
 const name=(vertical?'Vertical':'Horizontal')+' Ruler';
 mockupMisc.set('Mockup Misc: '+name+' ('+facing+')',{name,type:'Ruler',vertical,facing,width:vertical?30:350,height:vertical?350:30,
  fill:'#ffffff',stroke:'#999999',lineWidth:1,fields:[['Major tick spacing','100'],['Unit value','1']]});
}
mockupMisc.set('Mockup Misc: Revision Table',{name:'Revision Table',type:'Revision',width:400,height:75,fill:'#ffffff',stroke:'#666666',lineWidth:1,
 fields:[['Title','REVISION HISTORY'],['Revision heading','REV'],['Date heading','DATE'],['Description heading','DESCRIPTION'],
  ['Revision','A'],['Date','10/23/2014'],['Description','Design modified']]});
mockupMisc.set('Mockup Misc: Status Bar',{name:'Status Bar',type:'Status',width:500,height:30,fill:'#ffffff',stroke:'#999999',lineWidth:1,
 fields:[['Status','Status text'],['Text 2','Text 2'],['Text 3','Text 3']]});
for(const [color,fill,shade,stroke] of [
 ['green','#00dd00','#004400','#006600'],['red','#dd0000','#440000','#660000'],
 ['blue','#ccccff','#0000ff','#000066'],['yellow','#ffff00','#888800','#999900'],['orange','#ffa500','#885000','#997000'],
]){
 mockupMisc.set('Mockup Misc: Pin ('+color+')',{name:'Pin',type:'Pin',width:10,height:25,fill,stroke,lineWidth:2,
  fields:[['Shade',shade],['Highlight','#ffffff'],['Stem color','#666666']]});
}
const mockupMiscCompositeParts={
 Revision:[
  [0,0,400,25],[0,25,50,25],[50,25,150,25],[200,25,200,25],
  [0,50,50,25],[50,50,150,25],[200,50,200,25],
 ],
 Status:[[5,5,195,20],[205,5,100,20],[310,5,115,20]],
};
const mockupMiscFrames=new Set(['Mockup Misc: Revision Frame','Mockup Misc: Status Frame']);
const mockupNavLayers=numberedFormFields('Layer',4);
const mockupBreadcrumbFrame='Mockup Navigation: Breadcrumb Frame';
const mockupBreadcrumbLabel='Mockup Navigation: Breadcrumb Label';
mockupMiscFrames.add(mockupBreadcrumbFrame);
const mockupNavStepFields=[...mockupNavLayers,['Current step','3'],['Text size','17'],['Text color','#666666'],['Active color','#008cff'],['Halo color','#ffffff']];
const mockupNavScrollFields=[['Position','20'],['Control fill','#99ddff'],['Control stroke','none']];
const mockupNavigation=new Map([
 ['Breadcrumb',300,30,'crumb',mockupNavLayers],
 ['Step Bar',300,50,'tableSteps',mockupNavStepFields,' (table labels)'],
 ['Step Bar',300,50,'steps',mockupNavStepFields],
 ['Cover Flow',400,200,'cover',[]],
 ['Horizontal Scroll Bar',200,20,'scroll',mockupNavScrollFields],
 ['Vertical Scroll Bar',20,200,'scroll',mockupNavScrollFields],
 ['Pagination',350,30,'pagination',[['Text','<< Prev 1 2 3 4 5 6 7 8 9 10 Next >>'],['Text size','17'],['Text color','#0000ff']]],
 ['Page Control',100,30,'pages',[['Current page','1']]],
 ['Map Navigator',60,100,'map',[['Control fill','#99ddff'],['Control stroke','none'],['Symbol stroke','#ffffff']]],
 ['Wheel Throbber 1',90,90,'wheel1',[]],
 ['Wheel Throbber 2',90,90,'wheel2',[]],
].map(([name,width,height,type,fields,suffix=''])=>[
 'Mockup Navigation: '+name+suffix,{name,width,height,type,fields,
  fill:type==='pages'?'#999999':type.endsWith('teps')?'#666666':'#ffffff',
  stroke:type==='pages'?'#ddeeff':type.endsWith('teps')?'#c4c4c4':'#999999'},
]));
const mockupText=new Map([
 ['Link',150,30,'link','Link',{Underline:true,'Font Color':'#0000ff'}],
 ['Horizontal Button Bar',500,25,'bar','',{}],
 ...['NW','NE','SW','SE'].map(dir=>['Callout',200,100,dir,'Callout',{
  Alignment:dir.endsWith('W')?'Left':'Right',Vertical:dir.startsWith('N')?'Top':'Bottom',
 }]),
 ['Sticky Note',200,200,'note','Note Line 1\nNote Line 2\nNote Line 3',{}],
 ['Bulleted List',150,135,'plain','-Line 1\n-Line 2\n-Line 3\n-Line 4',{Alignment:'Left',Vertical:'Top'}],
 ['Text Box',150,30,'box','Line 1',{Alignment:'Left',Left:-4}],
 ['Captcha',150,50,'captcha','fG2yQ23',{Size:25}],
 ['Alphanumeric',450,50,'plain','0-9 A B C D E F G H I J K L M N O P Q R S T U V W X Y Z',{Underline:true,'Font Color':'#0000ff'}],
 ['Paragraph of Text',250,470,'plain','Use this space to describe the proposed design, summarize the decisions behind it, and record any open questions for review.',
  {Size:12,Alignment:'Left',Vertical:'Top',Font:'Helvetica'}],
].map(([name,width,height,type,label,text])=>{
 const callout=name==='Callout';
 const filled=callout||['bar','note','box','captcha'].includes(type);
 return ['Mockup Text: '+name+(callout?' ('+type+')':''),{
  name,width,height,type,label,text:{Size:17,'Font Color':'#666666',...text},
  fill:type==='note'?'#ffffcc':filled?'#ffffff':'none',stroke:callout||filled?type==='note'?'#f62e00':'#666666':'none',
  fields:type==='bar'?[...mockupButtonFields,['Selected button','1']]:callout?[['Direction',type],['Style','Line']]:
   type==='captcha'?[['Pattern color','#88aaff']]:[],
 }];
}));
const mockupButtonBarFrame='Mockup Text: Button Bar Frame';
mockupMiscFrames.add(mockupButtonBarFrame);
const salesforceComponents=new Map(salesforceComponentArtwork.map(([name,index,width,height,parts])=>[
 'Salesforce / Components: '+name+' ('+index+')',{name,width,height,parts},
]));
const salesforceNativeParts=new Map();
for(const [kind,template] of salesforceComponents){
 mockupMiscFrames.add(kind+' Frame');
 template.parts.forEach((part,index)=>salesforceNativeParts.set(kind+' '+(index?'Part '+index:'Frame'),part));
}
const salesforceConnectors=new Map([
 ['Relationship','Relationship','ERzeroToMany',true,false],
 ['Relationship (dashed)','Relationship','ERzeroToMany',true,true],
 ['Integration','Integration','blockThin',true,false],
 ['Integration (dashed)','Integration','blockThin',true,true],
 ['Default Relationship Connector','Default Relationship Connector','ERzeroToMany',false,false],
 ['Default Relationship Connector (dashed)','Default Relationship Connector','ERzeroToMany',false,true],
 ['Default Relationship Connector (arrow)','Default Relationship Connector','blockThin',false,false],
 ['Default Relationship Connector (dashed arrow)','Default Relationship Connector','blockThin',false,true],
].map(([key,name,end,badge,dashed])=>['Salesforce / Components: '+key,{
 name,notation:'crow',start:badge?end:'',end,dashed,badge:badge?'Relationship':'',open:dashed&&end==='ERzeroToMany',
}]));
const relationStencil=kind=>entityRelationEdges.get(kind)||salesforceConnectors.get(kind);
const alibabaCloudStencils=new Map(alibabaCloudArtwork.map(([id,name,tags,width,height,viewWidth,viewHeight,points,path])=>[
 'Alibaba Cloud: '+id,{name,tags,width,height,viewWidth,viewHeight,points,path},
]));
function registerAws17Stencils(menu,rows){
 const variants=new Map();
 return new Map(rows.map(([id,name,tags,width,height,viewWidth,viewHeight,points,paints,items,gradient])=>{
  const variant=(variants.get(id)??0)+1;
  variants.set(id,variant);
  const color=paint=>paints.includes(paint)?'Color '+(paints.indexOf(paint)+1):paint;
  const key='AWS17 / '+menu+': '+id+(variant===1?'':' ('+variant+')');
  return [key,{name,tags,width,height,viewWidth,viewHeight,points,
   fields:paints.map((paint,index)=>['Color '+(index+1),paint]),gradient:gradient&&[color(gradient[0]),color(gradient[1]),gradient[2]],
   artwork:items.map(([tag,attributes,paint,text])=>[tag,{...attributes,fill:color(paint),stroke:color(attributes.stroke??'none')},text])}];
 }));
}
const aws17AnalyticsStencils=registerAws17Stencils('Analytics',aws17AnalyticsArtwork);
const aws17ApplicationServicesStencils=registerAws17Stencils('Application Services',aws17ApplicationServicesArtwork);
const aws17ArtificialIntelligenceStencils=registerAws17Stencils('Artificial Intelligence',aws17ArtificialIntelligenceArtwork);
const aws17BusinessProductivityStencils=registerAws17Stencils('Business Productivity',aws17BusinessProductivityArtwork);
const aws17ComputeStencils=registerAws17Stencils('Compute',aws17ComputeArtwork);
const aws17ContactCenterStencils=registerAws17Stencils('Contact Center',aws17ContactCenterArtwork);
const aws17DatabaseStencils=registerAws17Stencils('Database',aws17DatabaseArtwork);
const aws17DesktopAndAppStreamingStencils=registerAws17Stencils('Desktop and App Streaming',aws17DesktopAndAppStreamingArtwork);
const aws17DeveloperToolsStencils=registerAws17Stencils('Developer Tools',aws17DeveloperToolsArtwork);
const aws17GameDevelopmentStencils=registerAws17Stencils('Game Development',aws17GameDevelopmentArtwork);
const aws17GeneralStencils=registerAws17Stencils('General',aws17GeneralArtwork);
const aws17GroupBadges=registerAws17Stencils('Groups',aws17GroupsArtwork);
const aws17InternetOfThingsStencils=registerAws17Stencils('Internet of Things',aws17InternetOfThingsArtwork);
const aws17ManagementToolsStencils=registerAws17Stencils('Management Tools',aws17ManagementToolsArtwork);
const aws17MessagingStencils=registerAws17Stencils('Messaging',aws17MessagingArtwork);
const aws17MigrationStencils=registerAws17Stencils('Migration',aws17MigrationArtwork);
const aws17MobileServicesStencils=registerAws17Stencils('Mobile Services',aws17MobileServicesArtwork);
const aws17NetworkAndContentDeliveryStencils=registerAws17Stencils('Network and Content Delivery',aws17NetworkAndContentDeliveryArtwork);
const aws17OnDemandWorkforceStencils=registerAws17Stencils('On-Demand Workforce',aws17OnDemandWorkforceArtwork);
const aws17SDKStencils=registerAws17Stencils('SDK',aws17SDKArtwork);
const aws17SecurityIdentityAndComplianceStencils=registerAws17Stencils('Security Identity and Compliance',aws17SecurityIdentityAndComplianceArtwork);
const aws17StorageStencils=registerAws17Stencils('Storage',aws17StorageArtwork);
const aws17Stencils=new Map([...aws17AnalyticsStencils,...aws17ApplicationServicesStencils,...aws17ArtificialIntelligenceStencils,...aws17BusinessProductivityStencils,...aws17ComputeStencils,...aws17ContactCenterStencils,...aws17DatabaseStencils,...aws17DesktopAndAppStreamingStencils,...aws17DeveloperToolsStencils,...aws17GameDevelopmentStencils,...aws17GeneralStencils,...aws17GroupBadges,...aws17InternetOfThingsStencils,...aws17ManagementToolsStencils,...aws17MessagingStencils,...aws17MigrationStencils,...aws17MobileServicesStencils,...aws17NetworkAndContentDeliveryStencils,...aws17OnDemandWorkforceStencils,...aws17SDKStencils,...aws17SecurityIdentityAndComplianceStencils,...aws17StorageStencils]);
const aws17GroupFrames=new Map(aws17GroupsFrames.map(([id,name,width,height,top,fill,stroke,lineWidth,dash,badge])=>[
 'AWS17 / Groups: '+id,{name,width,height,top,fill,stroke,lineWidth,dash,badge},
]));
for(const kind of aws17GroupFrames.keys())mockupMiscFrames.add(kind);
const aws17SpotFleet='AWS17 / Compute: Spot Fleet';
const aws17ComputeMenu=[...aws17ComputeStencils.keys()];
aws17ComputeMenu.splice(22,0,aws17SpotFleet);
mockupMiscFrames.add(aws17SpotFleet);
function registerCiscoStencils(menu,rows,family='Cisco'){
 return new Map(rows.map(([id,name,tags,width,height,viewWidth,viewHeight,points,fields,artwork])=>[
  family+' / '+menu+': '+id,{name,tags,width,height,viewWidth,viewHeight,points,fields,artwork,aspectLocked:false},
 ]));
}
const ciscoServersStencils=registerCiscoStencils('Servers',ciscoServersArtwork);
const ciscoStorageStencils=registerCiscoStencils('Storage',ciscoStorageArtwork);
const ciscoSwitchesStencils=registerCiscoStencils('Switches',ciscoSwitchesArtwork);
const ciscoWirelessStencils=registerCiscoStencils('Wireless',ciscoWirelessArtwork);
const ciscoSafeArchitectureStencils=new Map(ciscoSafeArchitectureArtwork.map(([id,name,tags,width,height,viewWidth,viewHeight,points,fields,resource],index)=>[
 'Cisco Safe / Architecture: '+id+' '+(index+1),
 {name,tags,width,height,viewWidth,viewHeight,points,fields,artwork:[...ciscoSafeArchitectureBackground,resource],aspectLocked:false},
]));
const ciscoSafeBusinessIconsStencils=registerCiscoStencils('Business Icons',ciscoSafeBusinessIconsArtwork,'Cisco Safe');
const ciscoSafeCapabilityStencils=new Map(ciscoSafeCapabilityArtwork.map(([id,name,tags,width,height,viewWidth,viewHeight,points,fields,resource],index)=>[
 'Cisco Safe / Capability: '+id+' '+(index+1),
 {name,tags,width,height,viewWidth,viewHeight,points,fields,
  artwork:[resource,['ellipse',{cx:50,cy:50,rx:49,ry:49,fill:'strokeColor',stroke:'none'}],resource],aspectLocked:false},
]));
const ciscoSafeDesignStencils=new Map(ciscoSafeDesignArtwork.map(([id,name,tags,width,height,viewWidth,viewHeight,points,fields,layers],index)=>[
 'Cisco Safe / Design: '+id+' '+(index+1),
 {name,tags,width,height,viewWidth,viewHeight,points,fields,
  artwork:layers.map(layer=>ciscoSafeDesignVectors[layer]),aspectLocked:false},
]));
const ciscoSafeIoTThingsIconsStencils=registerCiscoStencils('IoT Things Icons',ciscoSafeIoTThingsIconsArtwork,'Cisco Safe');
const ciscoSafePeoplePlacesThingsIconsStencils=registerCiscoStencils('People, Places, Things Icons',ciscoSafePeoplePlacesThingsIconsArtwork,'Cisco Safe');
const ciscoSafeSecurityIconsStencils=registerCiscoStencils('Security Icons',ciscoSafeSecurityIconsArtwork,'Cisco Safe');
const ciscoSafeTechnologyIconsStencils=registerCiscoStencils('Technology Icons',ciscoSafeTechnologyIconsArtwork,'Cisco Safe');
const ciscoSafeThreatStencils=new Map(ciscoSafeThreatArtwork.map(([id,name,tags,width,height,viewWidth,viewHeight,points,fields,group,path])=>[
 'Cisco Safe / Threat: '+id,
 {name,tags,width,height,viewWidth,viewHeight,points,fields,
  artwork:[path,ciscoSafeThreatBackings[group],path],aspectLocked:false},
]));
const citrixLocationsStencils=new Map([...registerCiscoStencils('Locations',citrixLocationsArtwork,'Citrix')].map(([kind,entry])=>[
 kind,{...entry,aspectLocked:true},
]));
const citrixUsersAndDevicesStencils=new Map([...registerCiscoStencils('Users and Devices',citrixUsersAndDevicesArtwork,'Citrix')].map(([kind,entry])=>[
 kind,{...entry,aspectLocked:true},
]));
const citrixCloudServicesStencils=new Map([...registerCiscoStencils('Cloud Services',citrixCloudServicesArtwork,'Citrix')].map(([kind,entry])=>[
 kind,{...entry,aspectLocked:true},
]));
const citrixComponentsStencils=new Map([...registerCiscoStencils('Components',citrixComponentsArtwork.map(([id,...row],index)=>[id+' '+(index+1),...row]),'Citrix')].map(([kind,entry])=>[
 kind,{...entry,aspectLocked:true},
]));
const citrixResourcesStencils=new Map([...registerCiscoStencils('Resources',citrixResourcesArtwork,'Citrix')].map(([kind,entry])=>[
 kind,{...entry,aspectLocked:true},
]));
const citrixNetScalerStencils=new Map([...registerCiscoStencils('NetScaler',citrixNetScalerArtwork,'Citrix')].map(([kind,entry])=>[
 kind,{...entry,aspectLocked:true},
]));
const citrixNetworkingStencils=new Map([...registerCiscoStencils('Networking',citrixNetworkingArtwork,'Citrix')].map(([kind,entry])=>[
 kind,{...entry,aspectLocked:true},
]));
const citrixAuthenticationStencils=new Map([...registerCiscoStencils('Authentication',citrixAuthenticationArtwork,'Citrix')].map(([kind,entry])=>[
 kind,{...entry,aspectLocked:true},
]));
const citrixLegacyStencils=new Map(citrixLegacyArtwork.map(([id,name,tags,width,height,viewWidth,viewHeight,points,fields,artwork,gradient])=>[
 'Citrix (legacy): '+id,{name,tags,width,height,viewWidth,viewHeight,points,fields,artwork,gradient,aspectLocked:true},
]));
const gcpCategoriesStencils=new Map(gcpCategoriesArtwork.map(([id,name,tags,width,height,viewWidth,viewHeight,points,fields,artwork,gradient,label])=>[
 'GCP Categories: '+id,{name,tags,width,height,viewWidth,viewHeight,points,fields,artwork,label,aspectLocked:true},
]));
const gcpCoreProductsStencils=new Map(gcpCoreProductsArtwork.map(([id,name,tags,width,height,viewWidth,viewHeight,points,fields,artwork,gradient,label])=>[
 'GCP Core Products: '+id,{name,tags,width,height,viewWidth,viewHeight,points,fields,artwork,label,aspectLocked:true},
]));
const gcpGeneralIconsStencils=new Map(gcpGeneralIconsArtwork.map(([id,name,tags,width,height,viewWidth,viewHeight,points,fields,artwork,gradient,label],index)=>[
 'GCP / General Icons: '+id+' '+(index+1),{name,tags,width,height,viewWidth,viewHeight,points,fields,artwork,label,aspectLocked:true},
]));
const networkVectorStencils=new Map([...ciscoServersStencils,...ciscoStorageStencils,...ciscoSwitchesStencils,...ciscoWirelessStencils,...ciscoSafeArchitectureStencils,...ciscoSafeBusinessIconsStencils,...ciscoSafeCapabilityStencils,...ciscoSafeDesignStencils,...ciscoSafeIoTThingsIconsStencils,...ciscoSafePeoplePlacesThingsIconsStencils,...ciscoSafeSecurityIconsStencils,...ciscoSafeTechnologyIconsStencils,...ciscoSafeThreatStencils,...citrixLocationsStencils,...citrixUsersAndDevicesStencils,...citrixCloudServicesStencils,...citrixComponentsStencils,...citrixResourcesStencils,...citrixNetScalerStencils,...citrixNetworkingStencils,...citrixAuthenticationStencils,...citrixLegacyStencils,...gcpCategoriesStencils,...gcpCoreProductsStencils,...gcpGeneralIconsStencils]);
const salesforceIcons=new Map();
const salesforcePaintByCategory={Product:salesforceProductPaint,Platform:salesforcePlatformPaint,Industry:salesforceIndustryPaint};
const salesforceIconLibraries=Object.fromEntries(salesforceIconArtwork.map(([category,rows])=>{
 const library='Salesforce / '+category;
 const keys=rows.map(([id,name,tags,width,height,viewWidth,viewHeight,points,artwork])=>{
  const base=library+': '+name;
  const key=salesforceIcons.has(base)?base+' ('+id+')':base;
  const fields=salesforcePaintByCategory[category]?.[id]??[];
  salesforceIcons.set(key,{name,tags:id+' '+tags,width,height,viewWidth,viewHeight,points,artwork,fields});
  return key;
 });
 return [library,keys];
}));
const gcpZoneCells=new Map();
function registerGcpCellTemplates(menu,artwork){
 return new Map(artwork.map((entry,index)=>{
 const kind=menu+': '+entry.name+' '+(index+1);
 function register(cells,prefix){
  return cells.map((cell,i)=>{
   const key=prefix+'.'+(i+1);
   const children=register(cell.children,key);
   const text=cell.label.replaceAll('<sup>rd</sup>','ʳᵈ').replaceAll('<sup>st</sup>','ˢᵗ').replaceAll('<b>','').replaceAll('</b>','');
   const points=cell.style.points?JSON.parse(cell.style.points).map(([x,y])=>[x,y]):undefined;
   const data={...cell,kind:key,children,text,points};
   gcpZoneCells.set(key,data);return data;
  });
 }
 return [kind,{...entry,cells:register(entry.cells,kind)}];
 }));
}
const gcpZones=registerGcpCellTemplates('GCP / Zones',gcpZonesArtwork);
const gcpServiceCards=registerGcpCellTemplates('GCP / Service Cards',gcpServiceCardsArtwork);
const gcpUserDeviceCards=registerGcpCellTemplates('GCP / User and Device Cards',gcpUserDeviceCardsArtwork);
const gcpCompute=registerGcpCellTemplates('GCP / Compute',gcpComputeArtwork);
const gcpApiManagement=registerGcpCellTemplates('GCP / API Management',gcpApiManagementArtwork);
const gcpSecurity=registerGcpCellTemplates('GCP / Security',gcpSecurityArtwork);
const gcpDataAnalytics=registerGcpCellTemplates('GCP / Data Analytics',gcpDataAnalyticsArtwork);
const gcpDataTransfer=registerGcpCellTemplates('GCP / Data Transfer',gcpDataTransferArtwork);
const gcpAiAndMachineLearning=registerGcpCellTemplates('GCP / AI and Machine Learning',gcpAiAndMachineLearningArtwork);
const gcpInternetOfThings=registerGcpCellTemplates('GCP / Internet of Things',gcpInternetOfThingsArtwork);
const gcpDatabases=registerGcpCellTemplates('GCP / Databases',gcpDatabasesArtwork);
const gcpStorage=registerGcpCellTemplates('GCP / Storage',gcpStorageArtwork);
const gcpOperations=registerGcpCellTemplates('GCP / Operations',gcpOperationsArtwork);
const gcpNetworking=registerGcpCellTemplates('GCP / Networking',gcpNetworkingArtwork);
const gcpCiCd=registerGcpCellTemplates('GCP / CI - CD',gcpCiCdArtwork);
const gcpExpandedProductCards=registerGcpCellTemplates('GCP / Expanded Product Cards',gcpExpandedProductCardsArtwork);
const gcpProductCards=registerGcpCellTemplates('GCP / Product Cards',gcpProductCardsArtwork);
const gcpCellTemplates=new Map([...gcpZones,...gcpServiceCards,...gcpUserDeviceCards,...gcpCompute,...gcpApiManagement,...gcpSecurity,...gcpDataAnalytics,...gcpDataTransfer,...gcpAiAndMachineLearning,...gcpInternetOfThings,...gcpDatabases,...gcpStorage,...gcpOperations,...gcpNetworking,...gcpCiCd,...gcpExpandedProductCards,...gcpProductCards]);
const libraryShapes={
 'GCP / Zones':[...gcpZones.keys()],
 'GCP / Service Cards':[...gcpServiceCards.keys()],
 'GCP / User and Device Cards':[...gcpUserDeviceCards.keys()],
 'GCP / Compute':[...gcpCompute.keys()],
 'GCP / API Management':[...gcpApiManagement.keys()],
 'GCP / Security':[...gcpSecurity.keys()],
 'GCP / Data Analytics':[...gcpDataAnalytics.keys()],
 'GCP / Data Transfer':[...gcpDataTransfer.keys()],
 'GCP / AI and Machine Learning':[...gcpAiAndMachineLearning.keys()],
 'GCP / Internet of Things':[...gcpInternetOfThings.keys()],
 'GCP / Databases':[...gcpDatabases.keys()],
 'GCP / Storage':[...gcpStorage.keys()],
 'GCP / Operations':[...gcpOperations.keys()],
 'GCP / Networking':[...gcpNetworking.keys()],
 'GCP / CI - CD':[...gcpCiCd.keys()],
 'GCP / Expanded Product Cards':[...gcpExpandedProductCards.keys()],
 'GCP Icons / Networking':gcpNetworkingIconsStencils,
 'GCP Icons / Networking (GCP2)':gcp2NetworkingIconsStencils,
 'GCP Icons / Operations':gcp2OperationsIconsStencils,
 'GCP Icons / Analytics':gcp2AnalyticsIconsStencils,
 'GCP Icons / Serverless':gcp2ServerlessIconsStencils,
 'GCP Icons / Compute':gcpComputeIconsStencils,
 'GCP Icons / Compute (GCP2)':gcp2ComputeIconsStencils,
 'GCP Icons / AI and Machine Learning':gcpAiIconsStencils,
 'GCP Icons / AI and Machine Learning (GCP2)':gcp2AiIconsStencils,
 'GCP / General Icons':[...gcpGeneralIconsStencils.keys()],
 'GCP / Product Cards':[...gcpProductCards.keys()],
 'Dynamics365 / Sub App':dynamics365SubAppStencils,
 'Dynamics365 / Product Family':dynamics365ProductFamilyStencils,
 'Dynamics365 / Mixed Reality':dynamics365MixedRealityStencils,
 'Dynamics365 / App':dynamics365AppStencils,
 'GCP / Paths':[...gcpPaths.keys()],
 'GCP Core Products':[...gcpCoreProductsStencils.keys()],
 'GCP Categories':[...gcpCategoriesStencils.keys()],
 'Citrix (legacy)':[...citrixLegacyStencils.keys()],
 'Citrix / Authentication':[...citrixAuthenticationStencils.keys()],
 'Citrix / Networking':[...citrixNetworkingStencils.keys()],
 'Citrix / NetScaler':[...citrixNetScalerStencils.keys()],
 'Citrix / Resources':[...citrixResourcesStencils.keys()],
 'Citrix / Components':[...citrixComponentsStencils.keys()],
 'Citrix / Cloud Services':[...citrixCloudServicesStencils.keys()],
 'Citrix / Users and Devices':[...citrixUsersAndDevicesStencils.keys()],
 'Citrix / Locations':[...citrixLocationsStencils.keys()],
 'Cumulus':[...cumulusStencils.keys()],
 'Cisco Safe / Threat':[...ciscoSafeThreatStencils.keys()],
 'Cisco Safe / Technology Icons':[...ciscoSafeTechnologyIconsStencils.keys()],
 'Cisco Safe / Security Icons':[...ciscoSafeSecurityIconsStencils.keys()],
 'Cisco Safe / People, Places, Things Icons':[...ciscoSafePeoplePlacesThingsIconsStencils.keys()],
 'Cisco Safe / IoT Things Icons':[...ciscoSafeIoTThingsIconsStencils.keys()],
 'Cisco Safe / Design':[...ciscoSafeDesignStencils.keys()],
 'Cisco Safe / Capability':[...ciscoSafeCapabilityStencils.keys()],
 'Cisco Safe / Business Icons':[...ciscoSafeBusinessIconsStencils.keys()],
 'Cisco Safe / Architecture':[...ciscoSafeArchitectureStencils.keys()],
 'Cisco / Wireless':[...ciscoWirelessStencils.keys()],
 'Cisco / Switches':[...ciscoSwitchesStencils.keys()],
 'Cisco / Storage':[...ciscoStorageStencils.keys()],
 'Cisco / Servers':[...ciscoServersStencils.keys()],
 'AWS18 / Arrows':[...aws18Arrows.keys()],
 'AWS17 / Storage':[...aws17StorageStencils.keys()],
 'AWS17 / Security Identity and Compliance':[...aws17SecurityIdentityAndComplianceStencils.keys()],
 'AWS17 / SDK':[...aws17SDKStencils.keys()],
 'AWS17 / On-Demand Workforce':[...aws17OnDemandWorkforceStencils.keys()],
 'AWS17 / Network and Content Delivery':[...aws17NetworkAndContentDeliveryStencils.keys()],
 'AWS17 / Mobile Services':[...aws17MobileServicesStencils.keys()],
 'AWS17 / Migration':[...aws17MigrationStencils.keys()],
 'AWS17 / Messaging':[...aws17MessagingStencils.keys()],
 'AWS17 / Management Tools':[...aws17ManagementToolsStencils.keys()],
 'AWS17 / Internet of Things':[...aws17InternetOfThingsStencils.keys()],
 'AWS17 / Groups':[...aws17GroupFrames.keys()],
 'AWS17 / General':[...aws17GeneralStencils.keys()],
 'AWS17 / Game Development':[...aws17GameDevelopmentStencils.keys()],
 'AWS17 / Developer Tools':[...aws17DeveloperToolsStencils.keys()],
 'AWS17 / Desktop and App Streaming':[...aws17DesktopAndAppStreamingStencils.keys()],
 'AWS17 / Database':[...aws17DatabaseStencils.keys()],
 'AWS17 / Contact Center':[...aws17ContactCenterStencils.keys()],
 'AWS17 / Compute':aws17ComputeMenu,
 'AWS17 / Business Productivity':[...aws17BusinessProductivityStencils.keys()],
 'AWS17 / Artificial Intelligence':[...aws17ArtificialIntelligenceStencils.keys()],
 'AWS17 / Application Services':[...aws17ApplicationServicesStencils.keys()],
 'AWS17 / Analytics':[...aws17AnalyticsStencils.keys()],
 'Allied Telesis / Wireless':alliedTelesisWireless,
 'Allied Telesis / Switch':alliedTelesisSwitch,
 'Allied Telesis / Storage':alliedTelesisStorage,
 'Allied Telesis / Security':alliedTelesisSecurity,
 'Allied Telesis / Media Converters':alliedTelesisMedia,
 'Allied Telesis / Computer and Terminals':alliedTelesisTerminals,
 'Allied Telesis / Buildings':alliedTelesisBuildings,
 'Alibaba Cloud':[...alibabaCloudStencils.keys()],
 ...salesforceIconLibraries,
 'Salesforce / Components':[...salesforceComponents.keys(),...salesforceConnectors.keys()],
 'Mockup Text':[...mockupText.keys()],
 'Mockup Navigation':[...mockupNavigation.keys()],
 'Mockup Misc':[...mockupMisc.keys()],
 'Mockup Markup':[...mockupMarkup.keys()],
 'Mockup Graphics':[...mockupGraphics.keys()],
 'Mockup Forms':[...mockupForms.keys()],
 'Mockup Containers':[...mockupContainers.keys()],
 'Mockup Buttons':[...mockupButtons.keys()],
 Sitemap:[...sitemapStencils.keys()],
 Kubernetes:[...kubernetesStencils.keys()],
 General:[...general,...Object.keys(generalConnectors)],
 Basic:[...basicStencils.keys(),...Object.keys(basicPartialRectangles)],
 Advanced:[...Object.keys(advancedPrimitives),'Process Bar','Advanced Container','Advanced List','Advanced List Item'],
 Misc:[...Object.keys(miscText),'Vertical List','Misc: Note',...Object.keys(miscTables).filter(kind=>kind!=='Vertical List'),...Object.keys(miscSketches),
  'Isometric Cube','Isometric Square','Isometric Edge 1','Isometric Edge 2','Left Curly Brace','Right Curly Brace',
  'Horizontal Line','Vertical Line','Horizontal Backbone','Vertical Backbone','Horizontal Crossbar','Vertical Crossbar',...Object.keys(miscImages),
  'Shape Group','Partial Rectangle (Top and Bottom)','Partial Rectangle (Left and Right)','Partial Rectangle (Open Top)','Waypoint',
  'Manual Line','Filled Edge','Tapered Arrow','Horizontal Elbow','Vertical Elbow','Arc','Zigzag'],
 Arrows:[...arrowStencils.keys()],
 Flowchart:[...flowchartStencils.keys()],
 ...clipartLibraries,
 'Active Directory':activeDirectoryKeys,
 Atlassian:[issueShape,...atlassianLegacyLogos,...atlassianAnnotations],
 'Atlassian / Apps':[...atlassianApps.keys()],
 'Atlassian / Work Types':[...atlassianWorkTypes.keys()],
 'Atlassian / Logos':[...atlassianLogos.keys()],
 'SAP / Annotations and Interfaces':[...sapAnnotations.keys()],
 'SAP / Connectors':[...sapConnectors.keys()].filter(kind=>kind.startsWith('SAP Connector: ')),
 'SAP / Default Connectors':[...sapDefaultConnectors.keys()],
 'SAP / Area Shapes':[...sapAreaShapes.keys()],
 'SAP / Default Shapes':[...sapAreaShapes.keys()].slice(0,20),
 'SAP / Numbers':[...sapNumbers.keys()],
 'SAP / Brand Names':[...sapBrandText.keys(),...sapBrandLogos.keys()],
 'SAP / Foundational':sapFoundational,
 'SAP / Integration Suite':sapIntegrationSuite,
 'SAP / App Dev Automation':sapAppDevAutomation,
 'SAP / Data Analytics':sapDataAnalytics,
 'SAP / AI':sapAI,
 'SAP / BTP SaaS':sapBtpSaas,
 'SAP / Generic Icons':sapGenericIcons,
 'SAP / Essentials':[sapEssentialsImage,...sapEssentialsComposites.keys(),sapUserAndClient,sapLegend,sapDiagramTitle,sapEssentialsCloud,sapWideDiagramTitle,sapLegendShort,sapSamlOidc,sapIdpProtocols,sapHttpsProtocol,sapUserStore],
 'SAP / Components':[sapEssentialsImage,sapComponentsUserClients,sapComponentsLegend,...sapComponentsSolutionBoxes.keys(),sapComponentsBtp,sapComponentsNonSap,sapComponentsBiggerBox,...[...sapComponentsFrames.keys()].slice(1)],
 Bootstrap:bootstrapPalette,
 Android:[...Object.keys(androidDevices),...androidControls.keys(),...androidSelection.keys(),...androidBadges.keys(),...androidContextBars.keys(),...androidWidgets.keys(),...androidMenus.keys(),...androidNavigationStencils.keys(),...androidProgress.keys(),...androidQuickscroll.keys(),...androidDetailShapes.keys(),...androidSectionHeaders.keys(),...androidSpinners.keys(),...androidSplitBars.keys(),...androidFinalShapes.keys()],
 'Data Flow Diagram':[...dataFlowShapes.keys()],
 'iOS Icons':[...iosIcons.keys()],
 'iOS6':[...ios6Devices.keys(),...ios6Backgrounds.keys(),...ios6ButtonBars.keys(),...ios6AppBars.keys(),...ios6TopBars.keys(),...ios6Navigation.keys(),...ios6Selections.keys(),...ios6Forms.keys(),...ios6Dialogs.keys(),...ios6LegacyIcons.keys(),...ios6Keyboards.keys(),...ios6Locations.keys(),...ios6CaptionedArtwork.keys(),'iOS6: Button group, horizontal',...ios6Pins.keys(),...ios6Media.keys(),...ios6Progress.keys(),...ios6ScreenControls.keys()],
 'iOS UI':[
  ...iosDevices.keys(),...iosAppBars.keys(),...iosControls.keys(),...iosSegmentedBars.keys(),...iosSearchPanels.keys(),
  ...[...iosMessagePanels.keys()].filter(key=>key!=='iOS UI: Action Dialog'),
  ...iosSettingsArtwork.map(([name])=>'iOS UI: '+name),'iOS UI: URL','iOS UI: Icon grid','iOS UI: Action Dialog',
  ...iosKeyboards.keys(),...iosMiscArtwork.flatMap(([name])=>{
   if(name==='Misc Bar')return ['iOS UI: Misc Bar','iOS UI: On-off button (On)','iOS UI: On-off button (Off)','iOS UI: Icon'];
   if(name==='Circle')return ['iOS UI: Circle','iOS UI: Page control'];
   return ['iOS UI: '+name];
  }),'iOS UI: Volume Control','iOS UI: Picker',
 ],
 'Entity Relation':[
  ...Object.keys(entityRelationTables).slice(0,8),'ER: List Item 3','ER: Entity with Attributes',
  ...[...entityRelationShapes.keys()].slice(1,-1),'ER: Hierarchy','ER: Note',...entityRelationEdges.keys(),
 ],
 UML:['Actor','Use Case','Class','Interface','Component','Package','Lifeline','Activation'],
 'UML 2.5':['Actor','Use Case','Class','Interface','Component','Package','Lifeline','Activation','Frame','Provided Interface','Required Interface','Initial State','Final State'],
 'BPMN 2.0 General':['Start Event','End Event','Exclusive Gateway','Swimlane/Container'],
 'BPMN 2.0 Tasks':['Task','User Task','Service Task','Manual Task','Script Task'],
 'BPMN 2.0 Choreographies':['Choreography Task','Collaboration Pool'],
 'BPMN 2.0 Events':['Start Event','Intermediate Event','End Event','Timer Event','Message Event','Signal Event'],
 'BPMN 2.0 Gateways':['Exclusive Gateway','Parallel Gateway','Inclusive Gateway','Event-Based Gateway','Complex Gateway'],
};
const knownShapes=new Set(Object.values(libraryShapes).flat());
for(const kind of gcpZoneCells.keys())knownShapes.add(kind);
knownShapes.add(sapComponentsClientFrame);
const aliases={'Use Case':'Ellipse',Decision:'Diamond',Relationship:'Diamond',Attribute:'Ellipse',Terminator:'Rounded Rectangle',Data:'Parallelogram',Merge:'Triangle','Data Store':'Cylinder/Database','External Entity':'Rectangle',Entity:'Rectangle',Connector:'Horizontal Line','Data Flow':'Directional Arrow'};
function drawAtlassianGlyph(template,style,tileWidth=template.width,tileHeight=template.height){
 const {tile,outline,hex,scale,vector}=template;
 const group=svg('g',{transform:`scale(${160/tileWidth} ${64/tileHeight})`});
 const border=outline?Math.max(1,tileWidth/24):0;
 const inset=border/2;
 if(tile){
  const paint={fill:tile,stroke:outline||'none','stroke-width':border};
  if(hex){
   const w=tileWidth-border,h=tileHeight-border,r=Math.max(0,h*.1146-inset*.5);
   const vertices=[[w/2,0],[w,h/4],[w,3*h/4],[w/2,h],[0,3*h/4],[0,h/4]];
   const edges=vertices.map(([x,y],index)=>{
    const [nx,ny]=vertices[(index+1)%vertices.length];
    const trim=r/(Math.sqrt(3)*Math.hypot(nx-x,ny-y));
    const dx=(nx-x)*trim,dy=(ny-y)*trim;
    return [x+dx+inset,y+dy+inset,nx-dx+inset,ny-dy+inset];
   });
   const path='M'+edges[0].slice(0,2).join(' ')+edges.map((edge,index)=>
    'L'+edge.slice(2).join(' ')+'A'+r+' '+r+' 0 0 1 '+edges[(index+1)%edges.length].slice(0,2).join(' ')
   ).join('')+'Z';
   group.append(svg('path',{d:path,...paint}));
  }else{
   group.append(svg('rect',{x:inset,y:inset,width:tileWidth-border,height:tileHeight-border,rx:tileWidth*.25-inset,ry:tileHeight*.25-inset,...paint}));
  }
 }
 const [width,height,paths]=vector;
 // The two agent stencils share a 24-unit canvas. Rovo Dev has an authored tile box.
 const boxWidth=hex?(template.name.startsWith('Rovo Dev Agent')?21.53:height*.8971):width;
 const boxLeft=hex&&template.name.startsWith('Rovo Dev Agent')?1.31:(width-boxWidth)/2;
 const sx=tileWidth*scale/boxWidth,sy=tileHeight*scale/height;
 const dx=tileWidth*(1-scale)/2-boxLeft*sx,dy=tileHeight*(1-scale)/2;
 const art=svg('g',{transform:`translate(${dx} ${dy}) scale(${sx} ${sy})`});
 for(const d of paths)art.append(svg('path',{d,fill:style.fill,stroke:style.stroke,'stroke-width':style['stroke-width']}));
 group.append(art);
 return group;
}
function drawAtlassianTemplate(template,style){
 const group=svg('g',{opacity:style.opacity??1});
 group.append(svg('rect',{width:160,height:64,fill:'transparent'}));
 const {lockup,width,height}=template;
 if(!lockup){group.append(drawAtlassianGlyph(template,style));return group;}
 const [heightRatio,offset]=lockup.box;
 const iconHeight=height/heightRatio;
 const iconTop=iconHeight*offset;
 const iconWidth=Math.min(width,iconHeight*(template.hex?.8971:1));
 const layer=svg('g',{transform:`scale(${160/width} ${64/height})`});
 const art=svg('g',{});
 art.append(drawAtlassianGlyph(template,style,iconWidth,iconHeight));
 art.setAttribute('transform',`translate(0 ${iconTop}) scale(${iconWidth/160} ${iconHeight/64})`);
 layer.append(art);
 let right=iconWidth;
 const appendWordmark=(vector,[gap,ratio,vertical],color)=>{
  const [naturalWidth,naturalHeight,paths]=vector;
  const markHeight=iconHeight*ratio,markWidth=markHeight*naturalWidth/naturalHeight;
  const x=right+iconHeight*gap;
  const y=iconTop+iconHeight*(.5+vertical)-markHeight/2;
  const mark=svg('g',{transform:`translate(${x} ${y}) scale(${markWidth/naturalWidth} ${markHeight/naturalHeight})`});
  for(const d of paths)mark.append(svg('path',{d,fill:color}));
  layer.append(mark);right=x+markWidth;
 };
 if(lockup.brand)appendWordmark(lockup.brand,lockup.brandLayout,style.fill);
 appendWordmark(lockup.word,lockup.layout,lockup.wordColor||'#1e1f21');
 group.append(layer);return group;
}
function drawDiagramComposite(template,style,data){
 const {width,height,parts}=template;
 const values=new Map(data);
 const group=svg('g',{opacity:style.opacity??1,transform:`scale(${160/width} ${64/height})`});
 group.append(svg('rect',{width,height,fill:'transparent'}));
 let caption=0;
 for(const [x,y,w,h,initial,fill,stroke,color,size,left,bold,rounded,type,editable,padding,layout] of parts){
  const paint={fill:fill||'none',stroke:stroke||'none','stroke-width':layout?.strokeWidth??1.2,opacity:layout?.opacity??1};
  if(type==='sap-service-icon'){
   const icon=drawSapIcon(layout.image,w,h,paint);
   icon.setAttribute('transform','translate('+x+' '+y+')');group.append(icon);
  }else if(layout?.image){
   group.append(svg('image',{x,y,width:w,height:h,href:layout.image}));
  }else if(type==='sap-legend-arrow'){
   const attributes={d:'M'+x+' '+y+'H'+(x+w),fill:'none'};
   styleSapConnector(attributes,{color:stroke,weight:1.5,to:true,dash:layout?.dash},group);
   group.append(svg('path',attributes));
  }else if(type==='inline-edit-path'){
   group.append(svg('path',{d:layout.path,transform:`translate(${x} ${y})`,...paint}));
  }else if(type==='atlassian-checkbox'||type==='atlassian-close'){
   const mark=type==='atlassian-checkbox'
    ?'M46.57 73.87L20.47 50.27L28.27 41.67L45.57 57.57L72.42 26.47L81.17 33.97Z'
    :'M21.4 71.5L43 50L21.4 28.5L28.5 21.4L50 43L71.5 21.4L78.6 28.5L57 50L78.5 71.5L71.5 78.5L50 57L28.5 78.5Z';
   group.append(svg('ellipse',{cx:x+w/2,cy:y+h/2,rx:w/2,ry:h/2,...paint}),
    svg('path',{class:'atlassian-button-mark',d:mark,fill:'#ffffff',transform:'translate('+x+' '+y+') scale('+w/100+' '+h/100+')'}));
  }else if(type==='atlassian-calendar'){
   group.append(svg('path',{class:'atlassian-calendar',d:'M5 100A5 5 0 0 1 0 95V15A5 5 0 0 1 5 10H20V0H30V10H70V0H80V10H95A5 5 0 0 1 100 15V95A5 5 0 0 1 95 100ZM10 90H90V30H10ZM40 80V50H80V80ZM55 70H65V60H55Z','fill-rule':'evenodd',transform:'translate('+x+' '+y+') scale('+w/100+' '+h/100+')',...paint}));
  }else if(type==='atlassian-table-glyph'){
   const glyph=atlassianTableGlyphs[layout.glyph];
   const art=svg('g',{transform:'translate('+x+' '+y+') scale('+w/glyph.w+' '+h/glyph.h+')',...paint});
   for(const d of glyph.paths)art.append(svg('path',{d,'fill-rule':'evenodd'}));
   if(glyph.dot){const [cx,cy,rx,ry]=glyph.dot;art.append(svg('ellipse',{cx,cy,rx,ry}));}
   group.append(art);
  }else if(type==='atlassian-table-progress'){
   group.append(svg('rect',{x,y:y+h/2-5,width:w,height:10,rx:5,...paint}));
   group.append(svg('rect',{x,y:y+h/2-5,width:w*layout.barPos/100,height:10,rx:5,...paint,fill:layout.barFill}));
  }else if(type==='atlassian-location'){
   group.append(svg('path',{d:'M39.97 100.87L9.97 58.87A36 36 0 1 1 69.97 58.87Z',transform:`translate(${x} ${y+h}) scale(${w/79.94} ${-h/100.87})`,...paint}));
  }else if(type==='rhombus'){
   group.append(svg('path',{d:`M${x+w/2} ${y}L${x+w} ${y+h/2}L${x+w/2} ${y+h}L${x} ${y+h/2}Z`,...paint}));
  }else if(type==='settings'&&layout){
   group.append(svg('path',{class:'atlassian-inline-settings',d:'M12.62 56.77A38 38 0 0 1 12.62 43.17L1.62 38.47A3 3 0 0 1 0.12 35.57L4.62 24.97A3 3 0 0 1 8.12 24.17L18.72 28.37A38 38 0 0 1 28.32 18.87L24.12 8.07A3 3 0 0 1 25.52 4.27L35.32 0.27A3 3 0 0 1 38.52 1.67L43.12 12.67A38 38 0 0 1 56.72 12.67L61.32 1.97A3 3 0 0 1 64.52 0.27L74.92 4.67A3 3 0 0 1 76.12 7.37L71.52 18.67A38 38 0 0 1 81.12 28.37L91.92 23.97A3 3 0 0 1 95.52 25.57L99.32 34.57A3 3 0 0 1 98.32 38.47L87.32 42.87A38 38 0 0 1 87.32 56.87L98.12 61.37A3 3 0 0 1 99.72 64.57L95.32 74.77A3 3 0 0 1 91.92 75.87L81.22 71.57A38 38 0 0 1 71.52 81.37L75.82 91.77A3 3 0 0 1 74.92 95.27L63.92 99.77A3 3 0 0 1 61.32 98.17L56.92 87.37A38 38 0 0 1 43.22 87.37L38.52 97.97A3 3 0 0 1 35.22 99.47L24.72 95.27A3 3 0 0 1 23.72 92.57L28.32 81.37A38 38 0 0 1 18.62 71.57L8.32 75.77A3 3 0 0 1 4.42 74.77L0.52 64.77A3 3 0 0 1 1.92 61.27ZZM23.42 49.97A26.5 26.5 0 0 0 49.92 76.47A26.5 26.5 0 0 0 76.42 49.97A26.5 26.5 0 0 0 49.92 23.47A26.5 26.5 0 0 0 23.42 49.97Z',...paint,'fill-rule':'evenodd',transform:'translate('+x+' '+y+') scale('+w/100.03+' '+h/99.77+')'}));
  }else if(type==='atlassian-alert'){
   group.append(svg('path',{class:'atlassian-flag-alert',d:atlassianAlertPath,'fill-rule':'evenodd',...paint,transform:'translate('+x+' '+y+') scale('+w/100.19+' '+h/85.37+')'}));
  }else if(type==='mxgraph.mscae.intune.subscription_portal'){
   group.append(svg('path',{class:'atlassian-subscription-portal',d:'M1.8 89.95A1.4 1.4 0 0 1 0.2 88.05L2.4 79.85A1.3 1.3 0 0 1 3.9 79.45L10.6 86.05A1.3 1.3 0 0 1 9.8 87.95ZM8 70.25A3 3 0 0 1 8 66.95L62.5 12.55A3 3 0 0 1 65.4 12.55L77.8 24.95A3 3 0 0 1 77.8 27.55L23.3 82.35A3 3 0 0 1 20.3 82.35ZM69 8.85A3 3 0 0 1 69 5.85L73.2 2.05A10 10 0 0 1 82 1.05A15 15 0 0 1 89.1 7.85A10 10 0 0 1 88.6 15.95L84.1 20.95A3 3 0 0 1 81.2 20.95Z',...paint,transform:'translate('+x+' '+y+') scale('+w/90.08+' '+h/90.07+')'}));
  }else if(layout?.iosIcon){
   const icon=svg('g',{transform:'translate('+x+' '+y+') scale('+w/160+' '+h/64+')'});
   icon.append(drawIosArtwork(iosIcons.get('iOS Icon: '+layout.iosIcon),paint));group.append(icon);
  }else if(layout?.atlassianRadio){
   const selected=(values.get('Selected '+(caption+1))??(layout.checked?'1':'0'))==='1';
   group.append(svg('ellipse',{cx:x+w/2,cy:y+h/2,rx:w/2-(selected?1:0),ry:h/2-(selected?1:0),fill:selected?'#ffffff':fill,stroke:selected?'#0057D8':stroke,'stroke-width':selected?4:1}));
  }else if(type==='checkbox2'||type==='radioButton2'){
   const selected=(values.get('Selected '+(caption+1))??(layout?.checked?'1':'0'))==='1';
   const markFill=selected?layout?.checkedFill||'#0085fc':paint.fill;
   const frame={...paint,fill:markFill,stroke:stroke||'#adb5bd'};
   if(layout?.atlassianCheckbox){
    group.append(svg('rect',{x,y,width:w,height:h,rx:Math.min(w,h)*(selected?.1:.15),fill:markFill,stroke:selected?'none':layout?.uncheckedStroke??stroke,'stroke-width':1}));
    if(selected)group.append(svg('path',{class:'atlassian-checkbox-mark',d:'M10.4 63.4L36.4 87L90.2 25L81.5 17.3L35.4 70.8L18.1 54.9Z',fill:'#ffffff',transform:'translate('+x+' '+y+') scale('+w/100+' '+h/100+')'}));
   }else if(type==='radioButton2')group.append(svg('ellipse',{cx:x+w/2,cy:y+h/2,rx:w/2,ry:h/2,...frame}));
   else group.append(svg('rect',{x,y,width:w,height:h,rx:2,...frame}));
   if(selected&&!layout?.atlassianCheckbox){
    if(type==='radioButton2')group.append(svg('ellipse',{cx:x+w/2,cy:y+h/2,rx:w*.24,ry:h*.24,fill:'#ffffff'}));
    else group.append(svg('path',{d:`M${x+w*.2} ${y+h*.5}l${w*.22} ${h*.22}l${w*.38} ${-h*.42}`,fill:'none',stroke:'#ffffff','stroke-width':1.4}));
   }
  }else if(type==='ellipse')group.append(svg('ellipse',{cx:x+w/2,cy:y+h/2,rx:w/2,ry:h/2,...paint}));
  else if(type==='logo'){
   group.append(svg('rect',{x,y,width:w,height:h,rx:Math.min(w,h)*.17,...paint}));
   const mark=svg('text',{x:x+w/2,y:y+h*.74,fill:'#ffffff','font-family':'system-ui','font-size':h*.72,'font-weight':'700','text-anchor':'middle'});
   mark.textContent='B';group.append(mark);
  }
  else if(type==='triangle')group.append(svg('path',{d:`M${x} ${y}H${x+w}L${x+w/2} ${y+h}Z`,...paint}));
  else if(type==='line'){
   const d=layout?.verticalLine?'M'+(x+w/2)+' '+y+'V'+(y+h):'M'+x+' '+(y+h/2)+'H'+(x+w);
   group.append(svg('path',{d,fill:'none',stroke:stroke||'#999999','stroke-width':layout?.strokeWidth??1}));
  }
  else if(type==='arc'){
   const angle=(fraction)=>fraction*2*Math.PI;
   const start=layout?.start??0,end=layout?.end??.8;
   const pt=fraction=>[x+w/2+w/2*Math.cos(angle(fraction)),y+h/2+h/2*Math.sin(angle(fraction))].join(' ');
   const sweep=((end-start)%1+1)%1;
   group.append(svg('path',{d:`M${pt(start)}A${w/2} ${h/2} 0 ${sweep>.5?1:0} 1 ${pt(end)}`,fill:'none',stroke:stroke&&stroke!=='none'?stroke:color||'#ffffff','stroke-width':2.5,'stroke-linecap':'round'}));
  }else if(type==='popover'){
   const {direction,pointer,depth,radius}=layout||{};
   group.append(svg('rect',{x,y,width:w,height:h,rx:Math.min(radius??5,w/2,h/2),...paint}));
   const offset=pointer||w/2,tip=depth||5;
   let d;
   if(direction==='south'||direction==='north'){
    const edge=direction==='south'?x:x+w,outer=edge+(direction==='south'?-tip:tip);
    const py=y+Math.min(Math.max(offset,tip),h-tip);
    d=`M${edge} ${py-tip}L${outer} ${py}L${edge} ${py+tip}Z`;
   }else{
    const edge=direction==='west'?y:y+h,outer=edge+(direction==='west'?-tip:tip);
    const px=x+Math.min(Math.max(offset,tip),w-tip);
    d=`M${px-tip} ${edge}L${px} ${outer}L${px+tip} ${edge}Z`;
   }
   group.append(svg('path',{d,...paint}));
  }else if(type==='leftButtonStriped'){
   const id='bootstrap-stripes-'+(++sketchPatternSequence);
   const pattern=svg('pattern',{id,width:10,height:10,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'});
   pattern.append(svg('path',{d:'M0 5H10',stroke:'#ffffff','stroke-width':4,opacity:.22}));
   const defs=svg('defs',{});defs.append(pattern);group.append(defs);
   const radius=Math.min(5,w/2,h/2);
   const outline=`M${x+radius} ${y}H${x+w}V${y+h}H${x+radius}Q${x} ${y+h} ${x} ${y+h-radius}V${y+radius}Q${x} ${y} ${x+radius} ${y}Z`;
   group.append(svg('path',{d:outline,...paint}),svg('path',{d:outline,fill:'url(#'+id+')'}));
  }
  else if(type==='more'){
   const left=layout?.direction==='west'||x<width/2;
   const outer=left?x+w:x,tip=left?x:x+w;
   group.append(svg('path',{d:`M${outer} ${y}L${tip} ${y+h/2}L${outer} ${y+h}`,fill:'none',stroke:stroke||color||'#a0a0a0','stroke-width':2,'stroke-linecap':'round','stroke-linejoin':'round'}));
  }else if(['topButton','leftButton','rightButton','bottomButton','tabTop','corner_round_rect'].includes(type)){
   const radius=Math.min(layout?.radius??5,w/2,h/2);
   const mask={
    topButton:[1,1,0,0],tabTop:[1,1,0,0],leftButton:[1,0,0,1],rightButton:[0,1,1,0],bottomButton:[0,0,1,1],
    corner_round_rect:layout?.flipV?(layout.flipH?[0,0,1,0]:[0,0,0,1]):(layout?.flipH?[0,1,0,0]:[1,0,0,0]),
   }[type];
   const [tl,tr,br,bl]=mask.map(value=>value*radius),r=x+w,b=y+h;
   const d=`M${x+tl} ${y}H${r-tr}Q${r} ${y} ${r} ${y+tr}V${b-br}Q${r} ${b} ${r-br} ${b}H${x+bl}Q${x} ${b} ${x} ${b-bl}V${y+tl}Q${x} ${y} ${x+tl} ${y}Z`;
   group.append(svg('path',{d,...paint}));
  }
  else if(type==='x'){
   group.append(svg('path',{d:`M${x} ${y}l${w} ${h}m0 ${-h}l${-w} ${h}`,stroke:stroke==='none'?'#596780':stroke||'#596780','stroke-width':layout?.strokeWidth??1}));
  }else if(type==='mxgraph.azure.azure_alert'){
   group.append(svg('path',{d:`M${x} ${y+h}L${x+w/2} ${y}L${x+w} ${y+h}Z`,fill:fill||'#de350a'}));
  }else{
   group.append(svg('rect',{x,y,width:w,height:h,rx:layout?.radius??(rounded?Math.min(5,h/4):0),...(layout?.shadow?{style:'filter:drop-shadow(0 2px 2px #0002)'}:{}),...paint}));
   if(type==='checkbox'||type==='close'){
    const d=type==='checkbox'?`M${x+w*.2} ${y+h*.5}l${w*.22} ${h*.22}l${w*.38} ${-h*.42}`:`M${x+w*.25} ${y+h*.25}l${w/2} ${h/2}m0 ${-h/2}l${-w/2} ${h/2}`;
    group.append(svg('path',{d,fill:'none',stroke:'#ffffff','stroke-width':1.5,'stroke-linecap':'round'}));
   }
  }
  if(!editable)continue;
  const value=values.get('Caption '+(++caption))??initial;
  if(!value)continue;
  const inset=Math.max(3,padding);
  const labelX=layout?.labelOutside?x+w+inset:left?x+inset:layout?.alignRight?x+w-inset:x+w/2;
  const availableWidth=layout?.labelOutside?width-labelX:w-inset*2;
  const fontSize=layout?.wrap?size:Math.min(size,Math.max(6,availableWidth/(Math.max(1,value.length)*.52)));
  const lines=layout?.wrap?value.split('\n').flatMap(line=>wrapLabel(line,Math.max(5,Math.floor(availableWidth/(fontSize*.56))))):[value.replaceAll('\n',' ')];
  const lineHeight=fontSize*1.15,spacing=(lines.length-1)*lineHeight;
  const labelY=layout?.vertical==='top'?y+(layout.top||0)+fontSize:
   layout?.vertical==='bottom'?y+h-(layout.bottom||0)-spacing:y+h/2+fontSize*.33-spacing/2;
  const label=svg('text',{x:labelX,y:labelY,'text-anchor':left?'start':layout?.alignRight?'end':'middle','font-size':fontSize,'font-family':layout?.font??'system-ui','text-decoration':layout?.underline?'underline':null,'font-weight':bold?'700':'400',fill:color||'#172b4d'});
  if(layout?.captionStyles&&value===initial){
   const ranges=layout.captionStyles.map(([phrase,attributes,offset])=>{
    const start=offset??value.indexOf(phrase);
    return {start,end:start+phrase.length,attributes};
   });
   let offset=0;
   lines.forEach((line,index)=>{
    const start=line?value.indexOf(line,offset):offset;
    const end=start+line.length;
    const row=svg('tspan',{x:labelX,y:labelY+index*lineHeight});
    let cursor=start;
    for(const range of ranges){
     const from=Math.max(start,range.start),to=Math.min(end,range.end);
     if(from>=to)continue;
     row.append(document.createTextNode(value.slice(cursor,from)));
     const span=svg('tspan',range.attributes);span.textContent=value.slice(from,to);row.append(span);
     cursor=to;
    }
    row.append(document.createTextNode(value.slice(cursor,end)));label.append(row);
    offset=end;
   });
  }else if(layout?.accent&&lines.length===1&&value===initial&&value.endsWith(layout.accent[0])){
   const [accent,fill]=layout.accent;
   label.textContent=value.slice(0,-accent.length);
   const suffix=svg('tspan',{fill});suffix.textContent=accent;label.append(suffix);
  }else if(lines.length===1){
   const email=layout?.email?lines[0].match(/(\s+\S+@\S+)$/):null;
   label.textContent=email?lines[0].slice(0,email.index):lines[0];
   if(email){const suffix=svg('tspan',{fill:'#596780'});suffix.textContent=email[1];label.append(suffix);}
  }
  else lines.forEach((line,index)=>{
   const tspan=svg('tspan',{x:labelX,dy:index?lineHeight:0});tspan.textContent=line;label.append(tspan);
  });
  group.append(label);
 }
 return group;
}
function drawBootstrapExtra(template,style,data){
 const {kind,layout}=template;
 const group=svg('g',{opacity:style.opacity??1});
 const paint={...style,opacity:1};
 group.append(svg('rect',{width:160,height:64,fill:'transparent'}));
 if(kind==='arc'){
  const point=fraction=>[80+68*Math.cos(fraction*Math.PI*2),32+27*Math.sin(fraction*Math.PI*2)].join(' ');
  const distance=((layout.end-layout.start)%1+1)%1;
  group.append(svg('path',{d:`M${point(layout.start)}A68 27 0 ${distance>.5?1:0} 1 ${point(layout.end)}`,...paint,fill:'none','stroke-linecap':'round'}));
 }else if(kind==='rangeInput'){
  const x=7+146*progressValue(data,'Position',layout.slider*100)/100;
  group.append(svg('rect',{x:4,y:23,width:152,height:18,rx:9,fill:style.fill}));
  group.append(svg('ellipse',{cx:x,cy:32,rx:8,ry:19,fill:style.stroke}));
 }else if(['checkbox2','radioButton2','switch'].includes(kind)){
  const selected=(new Map(data).get('Selected')??(layout.checked?'1':'0'))==='1';
  const markFill=selected?'#0085fc':style.fill;
  if(kind==='switch'){
   group.append(svg('rect',{x:4,y:9,width:152,height:46,rx:23,fill:markFill,stroke:style.stroke,'stroke-width':style['stroke-width']}));
   group.append(svg('ellipse',{cx:selected?119:41,cy:32,rx:27,ry:17,fill:selected?'#ffffff':'#adb6bd'}));
  }else{
   const frame={fill:markFill,stroke:style.stroke==='none'?'#adb5bd':style.stroke,'stroke-width':style['stroke-width']};
   if(kind==='radioButton2')group.append(svg('ellipse',{cx:80,cy:32,rx:71,ry:28,...frame}));
   else group.append(svg('rect',{x:8,y:5,width:144,height:54,rx:7,...frame}));
   if(selected&&kind==='radioButton2')group.append(svg('ellipse',{cx:80,cy:32,rx:32,ry:13,fill:'#ffffff'}));
   if(selected&&kind==='checkbox2')group.append(svg('path',{d:'M40 32l25 12 49-26',fill:'none',stroke:'#ffffff','stroke-width':5}));
  }
 }else{
  const rounded=kind==='rrect'||layout.rounded;
  group.append(svg('rect',{x:1,y:1,width:158,height:62,rx:layout.rounded?32:rounded?6:0,ry:rounded?18:0,...paint}));
 }
 return group;
}
function drawIosArtwork(icon,style){
 const group=svg('g',{transform:`scale(${160/icon.viewWidth} ${64/icon.viewHeight})`});
 const paint=(color,fallback)=>color==='inherit'?fallback:color==='strokeColor'?style.stroke:color;
 for(const part of icon.parts){
  if(part[0]==='text'){
   const [,x,y,value,size,color,align,vertical]=part;
   const label=svg('text',{x,y,fill:paint(color,style.stroke),'font-size':size,'text-anchor':{left:'start',center:'middle',right:'end'}[align],'dominant-baseline':vertical==='middle'?'central':'hanging'});
   label.textContent=value;group.append(label);continue;
  }
  const [fill,stroke,join,tag,x,y,width,height,arc,options]=part;
  const shape=tag==='path'?{d:x}:tag==='ellipse'?{cx:x+width/2,cy:y+height/2,rx:width/2,ry:height/2}:{x,y,width,height,...(tag==='roundrect'?{rx:Math.min(width,height)*arc/100}:{})};
  group.append(svg(tag==='roundrect'?'rect':tag,{...shape,fill:paint(fill,style.fill),stroke:style.stroke==='none'?'none':paint(stroke,style.stroke),'stroke-width':options?.width??style['stroke-width'],'stroke-linejoin':join||'round','stroke-linecap':options?.cap??'butt',opacity:options?.alpha??1,'vector-effect':'non-scaling-stroke'}));
 }
 return group;
}
// iOS control geometry follows the upstream iOS 7 palette and SVG output.
function drawIosControl(control,style,data){
 const group=svg('g',{opacity:style.opacity??1});
 group.append(svg('rect',{width:160,height:64,fill:'transparent'}));
 if(control.position===undefined){
  group.append(svg('rect',{width:160,height:64,rx:16,ry:64/3,...style,opacity:1,'vector-effect':'non-scaling-stroke'}));
  group.append(svg('path',{d:'M80 0V64',fill:'none',stroke:style.stroke,'stroke-width':style['stroke-width'],'vector-effect':'non-scaling-stroke'}));
  for(const [x,y,width,height] of [[8,6.5,9,2],[36.5,3,2,9],[33,6.5,9,2]]){
   group.append(svg('rect',{x:x*3.2,y:y*64/15,width:width*3.2,height:height*64/15,fill:'#0080f0'}));
  }
  return group;
 }
 const pos=160*progressValue(data,'Position',control.position)/100;
 const y=32;
 const track=stroke=>({fill:'none',stroke,'stroke-width':2,'vector-effect':'non-scaling-stroke'});
 group.append(svg('path',{d:`M0 ${y}H160`,...track(control.label?style.fill:'#bbbbbb')}));
 group.append(svg('path',{d:`M0 ${y}H${pos}`,...track(style.stroke)}));
 if(!control.label)group.append(svg('ellipse',{cx:pos,cy:y,rx:800/control.width,ry:320/control.height,fill:style.fill,stroke:'#bbbbbb','stroke-width':2,'vector-effect':'non-scaling-stroke'}));
 return group;
}
function drawIosAppBar(bar,style,data){
 const {width,height}=bar;
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 group.append(svg('rect',{width,height,fill:style.fill}));
 const color=style.stroke;
 for(const x of [6.5,10.5,14.5,18.5,22.5])group.append(svg('circle',{cx:x,cy:7.5,r:1.5,fill:color}));
 group.append(svg('circle',{cx:55,cy:10.5,r:1,fill:color}));
 group.append(svg('path',{d:'M52 8.5A3.5 3.5 0 0 1 58 8.5 M50 6.5A6 6 0 0 1 60 6.5',stroke:color,'stroke-width':2,fill:'none'}));
 const trailing=svg('g',{transform:`translate(${width} 7.5)`});
 trailing.append(svg('path',{d:'M-44 -2.5L-36 2.5L-40 5V-5L-36 -2.5L-44 2.5 M-20 -3H-5V-1H-3.5V1H-5V3H-20Z',stroke:color,fill:'none'}));
 trailing.append(svg('rect',{x:-19,y:-2,width:13,height:4,fill:color}));
 group.append(trailing);
 const values=new Map(data);
 const positions=[[26,4,'start'],[width/2-5,8,'middle'],[width-19,6,'end']];
 iosAppBarCaptions.forEach(([key,fallback],index)=>{
  const [x,size,anchor]=positions[index];
  const label=svg('text',{x,y:9.5,'font-size':size,'text-anchor':anchor,fill:'#aaaaaa'});
  label.textContent=values.get(key)??fallback;group.append(label);
 });
 return group;
}
function drawIosSegmentedBar(bar,style,data){
 const {width:w,height:h,field,captions}=bar;
 const group=svg('g',{transform:`scale(${160/w} ${64/h})`,opacity:style.opacity??1});
 const values=new Map(data);
 const fill=style.fill,stroke=style.stroke;
 const foreground={fill:'none',stroke,'stroke-width':field?2:1};
 const labels=(size,fontSize)=>captions.forEach((caption,index)=>{
  const el=svg('text',{x:(index+.5)*size,y:h/2,'dominant-baseline':'central','text-anchor':'middle','font-size':fontSize,fill:field||index===1?'#ffffff':'#222222'});
  el.textContent=values.get('Caption '+(index+1))??caption;group.append(el);
 });
 if(field){
  group.append(svg('path',{d:'M115 27H5A5 5 0 0 1 0 22V5A5 5 0 0 1 5 0H160A5 5 0 0 1 165 5V22A5 5 0 0 1 160 27H125L120 32Z',fill,stroke,'stroke-width':2}));
  for(let x=field;x<145;x+=field)group.append(svg('path',{d:`M${x} 0V27`,...foreground}));
  group.append(svg('path',{d:'M145 0V27',...foreground}));
  group.append(svg('path',{d:'M152 9L160 13.5L152 18Z',fill:stroke}));
  labels(field,field===75?12:10);
 }else{
  group.append(svg('rect',{width:w,height:h,rx:3,fill,stroke}));
  group.append(svg('rect',{x:41,width:41,height:h,fill:stroke}));
  group.append(svg('path',{d:'M41 0V12.5 M82 0V12.5 M123 0V12.5',...foreground}));
  labels(41,6);
 }
 return group;
}
function drawIosSearchPanel(panel,style,data){
 const {width,height,inset,ink,captions}=panel;
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 group.append(svg('rect',{width,height,fill:style.fill}));
 const values=new Map(data);
 const textAt=(index,x,y,size,fill,anchor)=>{
  const caption=svg('text',{x,y,fill,'font-size':size,'text-anchor':anchor,'dominant-baseline':'central'});
  caption.textContent=values.get('Caption '+(index+1))??captions[index];group.append(caption);
 };
 if(inset){
  group.append(svg('rect',{x:5,y:5,width:154,height:10,rx:3,fill:inset}));
  const icon=svg('g',{transform:'translate(65 7) scale(.0375 .09375)'});
  icon.append(drawIosArtwork(iosIcons.get('iOS Icon: Looking Glass'),{fill:'none',stroke:ink,'stroke-width':1}));
  group.append(icon);textAt(0,72,11,6,ink,'start');
 }else{
  textAt(0,82,11,10,'#222222','middle');
  textAt(1,160,11,10,'#0080f0','end');
 }
 return group;
}
function drawIosMessagePanel(panel,style,data){
 const {width=164,height,tiles,captions,layout}=panel;
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 const values=new Map(data);
 const rect=(x,y,width,height,fill,rx=0,stroke='none')=>group.append(svg('rect',{x,y,width,height,rx,fill,stroke,'stroke-width':.6}));
 const label=(index,x,y,size,fill,anchor='middle',maxCharacters)=>{
  const text=svg('text',{x,y,fill,'font-size':size,'text-anchor':anchor,'dominant-baseline':'central'});
  const caption=values.get('Caption '+(index+1))??captions[index];
  if(maxCharacters){
   wrapLabel(caption,maxCharacters).forEach((line,lineIndex)=>{
    const span=svg('tspan',{x,dy:lineIndex?size*1.2:0});span.textContent=line;text.append(span);
   });
  }else text.textContent=caption;
  group.append(text);
 };
 const icon=(name,x,y,w,h,fill,stroke)=>{
  const glyph=svg('g',{transform:`translate(${x} ${y}) scale(${w/160} ${h/64})`});
  glyph.append(drawIosArtwork(iosIcons.get('iOS Icon: '+name),{fill,stroke,'stroke-width':1}));group.append(glyph);
 };
 rect(0,0,width,height,style.fill,width===120?10.5:0);
 if(layout==='alert'){
  label(0,60,8,7,'#333333','middle',27);label(1,60,61.5,8,'#0680ff');
 }else if(layout==='dialog'){
  label(0,60,7,8,'#333333');label(1,60,23,7,'#333333','middle',28);
  label(2,30,60,8,'#0680ff');label(3,90,60,8,'#0680ff');
 }else if(layout==='action-dialog'){
  rect(8,6,148,21,'#e0e0e0',3);rect(8,33,148,21,'#e0e0e0',3);
  label(0,82,16.5,14,'#0080f0');label(1,82,43.5,14,'#0080f0');
 }else if(panel.listRows){
  for(let index=0;index<panel.listRows;index++){
   const y=10+20*index;
   if(panel.markers)rect(5,y-7.5,15,15,panel.markers[index],3);
   label(index,panel.markers?25:5,y,10,'#000000','start');
   if(!panel.markers)label(index+panel.listRows,145,y,10,'#999999','end');
   group.append(svg('path',{d:`M149 ${y-5}l5 5-5 5`,fill:'none',stroke:'#666666'}));
  }
 }else if(panel.name==='Status'){
  label(0,82,5,5,'#000000');label(1,82,15,5,'#bbbbbb');
  icon('Compose',144,5,15,15,'none','#0080f0');
 }else if(panel.layout==='inbox'){
  group.append(svg('circle',{cx:10,cy:10,r:5,fill:'#007ff8'}));
  group.append(svg('path',{d:'M149 5l5 5-5 5',fill:'none',stroke:'#666666'}));
  label(0,17,10,8,'#000000','start');label(1,145,10,8,'#999999','end');
  label(2,17,20,7,'#000000','start');label(3,17,30,5,'#808080','start');
 }else if(panel.layout==='conversation'){
  const callout=(x,y,w,h,fill,flipped)=>{
   const d=`M15 ${h-3}A20 10 0 0 1 0 ${h}A15 15 0 0 0 10 ${h-10}V10A10 10 0 0 1 20 0H${w-10}A10 10 0 0 1 ${w} 10V${h-10}A10 10 0 0 1 ${w-10} ${h}H20A10 10 0 0 1 15 ${h-3}Z`;
   group.append(svg('path',{d,fill,transform:flipped?`translate(${x+w} ${y}) scale(-1 1)`:`translate(${x} ${y})`}));
  };
  callout(5,15,90,20,'#e7e6ec',false);callout(57.4,40,100,35,'#0680ff',true);
  label(0,82,5,5,'#999999');label(1,22,25,6,'#000000','start',24);
  label(2,62,49,6,'#ffffff','start',25);label(3,162,85,5,'#999999','end');
 }else if(panel.name==='Message'){
  rect(25,3,114,14,'#fbfbfb',3,'#b3b3b3');label(0,29,10,8,'#b3b3b3','start');
  icon('Camera',5,5.5,15,9,'#666666','#f7f7f7');
  group.append(svg('circle',{cx:152,cy:10,r:7,fill:'#666666'}));
  icon('Microphone',150,5,4,10,'none','#f7f7f7');
 }else{
  rect(5,5,154,80,'#f1f1f1',3);
  const rows=tiles?2:4;
  for(let i=1;i<rows;i++)group.append(svg('path',{d:`M5 ${5+80*i/rows}H159`,stroke:'#d2d3d5','stroke-width':.7}));
  if(tiles){
   ['#68f783','#1960ec','#ffffff','#ffffff'].forEach((fill,index)=>{
    const x=10+32*(index%2),y=10+40*Math.floor(index/2);
    rect(x,y,22,22,fill,3);label(index,x+11,y+25,5,'#000000');
   });
   group.append(svg('path',{d:'M14 20a9 7 0 1 1 8 7l-5 3 1-4a9 7 0 0 1-4-6Z',fill:'#ffffff'}));
   icon('Mail',45,16,16,10,'#ffffff','#2299f3');
  }else for(let i=0;i<4;i++)label(i,82,15+20*i,8,'#0080f0');
  rect(5,90,154,20,'#ffffff',tiles?3:5);label(4,82,100,8,'#0080f0');
 }
 return group;
}
let keyboardGradientSequence=0;
function drawIosKeyboard(keyboard,style){
 const {gradients,parts}=iosKeyboardArtwork[keyboard.layout];
 const group=svg('g',{transform:`scale(${160/174} ${64/100})`,opacity:style.opacity??1});
 const defs=svg('defs',{});
 const colors=gradients.map(([start,end])=>{
  const id='ios-keyboard-gradient-'+(++keyboardGradientSequence);
  const gradient=svg('linearGradient',{id,x1:'0%',x2:'0%',y1:'0%',y2:'100%'});
  gradient.append(svg('stop',{offset:'0%','stop-color':start}),svg('stop',{offset:'100%','stop-color':end}));
  defs.append(gradient);return `url(#${id})`;
 });
 group.append(defs);
 for(const [tag,...part] of parts){
  if(tag==='text'){
   const [x,y,content,size,color]=part;
   const label=svg('text',{transform:`translate(${x} ${y}) scale(${174/keyboard.width} ${100/keyboard.height})`,'text-anchor':'middle','dominant-baseline':'central','font-size':size,fill:color});
   label.textContent=content;group.append(label);continue;
  }
  const [fill,stroke,width,join,shadow]=part.slice(-5);
  const [x,y,w,h,rx,ry]=part;
  const geometry=tag==='rect'?{x,y,width:w,height:h,rx,ry}:{d:x};
  if(shadow&&tag==='rect')group.append(svg('rect',{...geometry,y:y+1,fill:'#000000',opacity:.3}));
  group.append(svg(tag,{...geometry,fill:typeof fill==='number'?colors[fill]:fill,stroke,'stroke-width':width,'stroke-linejoin':join,'vector-effect':'non-scaling-stroke'}));
 }
 return group;
}
function drawIosUtilityControl(control,style,data){
 const {width:w,height:h,layout,fields}=control;
 const values=new Map(data??fields);
 const group=svg('g',{transform:`scale(${160/w} ${64/h})`,opacity:style.opacity??1});
 const rect=(x,y,width,height,fill,rx=0,stroke='none')=>group.append(svg('rect',{x,y,width,height,rx,fill,stroke}));
 const label=(value,x,y,size,fill)=>{
  const text=svg('text',{x,y,'text-anchor':'middle','dominant-baseline':'central','font-size':size,fill});
  text.textContent=value;group.append(text);
 };
 if(layout==='icon'){
  const id='ios-icon-fill-'+(++keyboardGradientSequence),defs=svg('defs',{}),paint=svg('linearGradient',{id,x1:'0%',x2:'0%',y1:'0%',y2:'100%'});
  paint.append(svg('stop',{offset:'0%','stop-color':'#00d0f0'}),svg('stop',{offset:'100%','stop-color':style.fill}));defs.append(paint);group.append(defs);
  group.append(svg('rect',{width:w,height:h,rx:w*.1,ry:h*.1,fill:`url(#${id})`}));
  label(values.get('Caption')??'Icon',w/2,h/2,8,'#ffffff');
 }else if(layout==='page'){
  const active=Math.min(5,Math.max(1,Number.parseInt(values.get('Page'),10)||5));
  rect(0,0,w,h,'transparent');
  for(let index=0;index<5;index++)group.append(svg('circle',{cx:2.5+index*11.25,cy:2.5,r:2.5,fill:index+1===active?style.fill:'#aaaaaa'}));
 }else if(layout==='volume'){
  const position=18+116*progressValue(data,'Position',60)/100;
  rect(0,0,w,h,'transparent');
  group.append(svg('path',{d:'M0 32H35L64 0V100L35 68H0Z',fill:'#666666',transform:'translate(0 3) scale(.09375 .08)'}));
  group.append(svg('path',{d:'M0 39H22L41 18V82L22 61H0Z M47 38L50 33A22 22 0 0 1 50 70L47 65A16 16 0 0 0 47 38Z M56.5 20L60 14A42 42 0 0 1 60 86L56.5 81A36 36 0 0 0 56.5 20Z M66 5L70 0A60 60 0 0 1 70 100L66 95A55 55 0 0 0 66 5Z',fill:'#666666',transform:'translate(146 0) scale(.14458 .14)'}));
  group.append(svg('path',{d:'M18 7H134',stroke:'#bbbbbb'}),svg('path',{d:`M18 7H${position}`,stroke:style.fill}));
  group.append(svg('circle',{cx:position,cy:7,r:7,fill:'#ffffff',stroke:'#bbbbbb'}));
 }else if(layout==='picker'){
  rect(0,0,w,h,'transparent');
  group.append(svg('path',{d:'M0 64H172 M0 96H172',stroke:'#a0a0a0','stroke-width':2}));
  fields.forEach(([key,fallback],i)=>label(values.get(key)??fallback,i===2?86:87.5,16+32*i,15,i===2?'#222222':'#a0a0a0'));
 }else if(layout==='grid'){
  const count=key=>Math.max(1,Math.min(20,Number.parseInt(values.get(key),10)||3));
  const columns=count('Columns'),rows=count('Rows');
  const cellWidth=w/(columns+(columns-1)*.1),cellHeight=h/(rows+(rows-1)*.1);
  for(let row=0;row<rows;row++)for(let col=0;col<columns;col++)rect(col*cellWidth*1.1,row*cellHeight*1.1,cellWidth,cellHeight,style.fill);
 }else if(layout==='url'){
  rect(0,0,w,h,style.fill);rect(w*.05,h*.15,w*.9,h*.7,'#d8d8d8',h*.1);
  const label=svg('text',{x:w/2,y:h/2,'text-anchor':'middle','dominant-baseline':'central',fill:'#222222','font-size':8});
  label.textContent=values.get('Address')??fields[0][1];group.append(label);
  const glyph=svg('g',{transform:`translate(${w*.95} ${h/2})`});
  glyph.append(svg('path',{d:'M-5 0A3 3 0 1 1-8-3',fill:'none',stroke:'#222222'}),svg('path',{d:'M-8-4L-6-3L-8-2Z',fill:'#222222'}));group.append(glyph);
 }else{
  const state=values.get('State')??fields[0][1];
  const on=state.trim().toLowerCase()==='on';
  rect(0,0,w,h,on?style.fill:'#ffffff',h/2,on?style.stroke:'#aaaaaa');
  group.append(svg('circle',{cx:on?w-h/2:h/2,cy:h/2,r:on?h/2-1:h/2,fill:on?'#ffffff':'none',stroke:on?'none':'#aaaaaa'}));
 }
 return group;
}
function drawIos6Artwork(template,style,data){
 const {artwork,landscape,width,height}=template;
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 const defs=svg('defs',{}),art=svg('g',landscape?{transform:`translate(0 ${artwork.width}) rotate(-90)`}:{});
 const paints=artwork.gradients.map(([top,bottom,y1,y2,alphaTop,alphaBottom])=>{
  const id='ios6-device-fill-'+(++keyboardGradientSequence);
  const gradient=svg('linearGradient',{id,gradientUnits:'userSpaceOnUse',x1:0,x2:0,y1,y2});
  gradient.append(svg('stop',{offset:'0%','stop-color':top,'stop-opacity':alphaTop}),svg('stop',{offset:'100%','stop-color':bottom,'stop-opacity':alphaBottom}));
  defs.append(gradient);return `url(#${id})`;
 });
 for(const [tag,...part] of artwork.parts){
  const [fill,stroke,lineWidth,opacity,join]=part.slice(artwork.labels?-5:-4);
  const [x,y,w,h,rx,ry]=part;
  const coords=tag==='path'?{d:x}:tag==='ellipse'?{cx:x+w/2,cy:y+h/2,rx:w/2,ry:h/2}:{x,y,width:w,height:h,rx,ry};
  const paint=typeof fill==='number'?paints[fill]:template.fill===fill?style.fill:fill;
  art.append(svg(tag,{...coords,fill:paint,stroke:template.stroke===stroke?style.stroke:stroke,'stroke-width':lineWidth,'stroke-linejoin':join??'miter',opacity}));
 }
 const values=new Map(data);
 for(const [key,fallback,x,anchor,y,size,color,bold] of template.captions??[]){
  const label=svg('text',{x,y:y??template.captionY??8.5,'font-size':size??template.captionSize??8,'font-weight':bold?'700':'400','text-anchor':anchor,'dominant-baseline':'central',fill:color??template.captionColor??'#222222'});
  label.textContent=values.get(key)??fallback;art.append(label);
 }
 group.append(defs,art);return group;
}
function drawIos6ButtonBar(bar,style,data){
 const {width,height,arrowX,arrowHeight,arrowWidth,textSize,textColor}=bar;
 const rowHeight=height/4,values=new Map(data??ios6ButtonBarData);
 const active=Math.max(0,Math.min(4,Number.parseInt(values.get(bar.horizontal?'Selected button':'Selected row')??'2',10)||0));
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 const id='ios6-button-bar-selection-'+(++keyboardGradientSequence),defs=svg('defs',{});
 const gradient=svg('linearGradient',{id,x1:'0%',x2:'0%',y1:'0%',y2:'100%'});
 gradient.append(svg('stop',{offset:'0%','stop-color':'#5d7585'}),svg('stop',{offset:'100%','stop-color':'#008cff'}));
 defs.append(gradient);group.append(defs);
 if(bar.horizontal){
  const segment=width/4,selectedX=segment*(active-1);
  group.append(svg('rect',{width,height,rx:3,fill:style.fill,stroke:style.stroke}));
  if(active)group.append(svg('rect',{x:selectedX,y:0,width:segment,height,rx:active===1||active===4?3:0,fill:`url(#${id})`,stroke:style.stroke}));
  for(let index=0;index<4;index++){
   if(index)group.append(svg('path',{d:`M${segment*index} 0V${height}`,stroke:style.stroke}));
   const key='Item '+(index+1),label=svg('text',{x:segment*(index+.5),y:height/2,'font-size':8,'text-anchor':'middle','dominant-baseline':'central',fill:index+1===active?'#ffffff':textColor});
   label.textContent=values.get(key)??key;group.append(label);
  }
  return group;
 }
 group.append(svg('rect',{width,height,rx:5,fill:style.fill,stroke:style.stroke}));
 for(let i=0;i<4;i++){
  const y=i*rowHeight,center=y+rowHeight/2,selected=i+1===active;
  if(selected){
   const d=i===0?`M0 ${y+5}Q0 ${y} 5 ${y}H160Q165 ${y} 165 ${y+5}V${y+rowHeight}H0Z`:
    i===3?`M0 ${y}H165V${height-5}Q165 ${height} 160 ${height}H5Q0 ${height} 0 ${height-5}Z`:`M0 ${y}H165V${y+rowHeight}H0Z`;
   group.append(svg('path',{d,fill:`url(#${id})`,stroke:style.stroke}));
  }else if(i)group.append(svg('path',{d:`M0 ${y}H165`,fill:'none',stroke:style.stroke}));
  const caption=svg('text',{x:10,y:center,'dominant-baseline':'central','font-size':textSize,fill:selected?'#ffffff':textColor});
  caption.textContent=values.get('Item '+(i+1))??'Item '+(i+1);group.append(caption);
  group.append(svg('path',{d:`M${arrowX} ${center-arrowHeight/2}l6 ${arrowHeight/2}-6 ${arrowHeight/2}`,fill:'none',stroke:'#c4c4c4','stroke-width':arrowWidth}));
 }
 return group;
}
function drawIos6Selection(template,style,data){
 const group=svg('g',{transform:'scale(.96969697 1.28)',opacity:style.opacity??1});
 const values=new Map(data);
 group.append(svg('rect',{width:165,height:50,rx:3,fill:style.fill,stroke:style.stroke}));
 for(let row=1;row<=4;row++){
  const y=(row-.5)*12.5,key=template.choice+' '+row;
  const checked=(values.get('Selected '+row)??(row===3?'1':'0'))==='1';
  if(template.type==='radio')group.append(svg('circle',{cx:5.5,cy:y,r:2.5,fill:checked?'#444444':'#dddddd',stroke:style.stroke,'stroke-width':.65}));
  else{
   group.append(svg('rect',{x:3,y:y-2.5,width:5,height:5,fill:checked?'#999999':'#dddddd',stroke:style.stroke,'stroke-width':.65}));
   if(checked)group.append(svg('path',{d:`M7 ${y-1.5}L5 ${y+1.5}L4.25 ${y+.5}`,fill:'none',stroke:style.stroke,'stroke-width':.65}));
  }
  const label=svg('text',{x:10,y,fill:'#666666','font-size':8,'dominant-baseline':'central'});
  label.textContent=values.get(key)??key;group.append(label);
 }
 return group;
}
function drawIos6Dialog(template,style,data){
 const values=new Map(data),defs=svg('defs',{});
 const group=svg('g',{transform:`scale(${160/150} ${64/100})`,opacity:style.opacity??1});
 const gradient=(top,bottom)=>{
  const id='ios6-dialog-'+(++keyboardGradientSequence),paint=svg('linearGradient',{id,x1:'0%',x2:'0%',y1:'0%',y2:'100%'});
  paint.append(svg('stop',{offset:'0%','stop-color':top}),svg('stop',{offset:'100%','stop-color':bottom}));defs.append(paint);return `url(#${id})`;
 };
 const background=gradient(style.fill,'#193168'),action=gradient('#497198','#c5cee1');
 group.append(defs,svg('rect',{width:150,height:100,rx:8,fill:background,stroke:style.stroke,opacity:.8}));
 const caption=(text,x,y,size)=>{
  const label=svg('text',{x,y,'font-size':size,fill:'#ffffff','text-anchor':'middle','dominant-baseline':'central'});
  label.textContent=text;group.append(label);
 };
 caption(values.get('Title')??'Something happened',75,12.5,12);
 const body=values.get('Description')??template.body;
 const lines=body.split('\n').flatMap(line=>wrapLabel(line,34));
 lines.forEach((line,index)=>caption(line,75,45+(index-(lines.length-1)/2)*10,8));
 const multiple=template.buttons.length>1;
 template.buttons.forEach((button,index)=>{
  const x=multiple?5+index*75:35,width=multiple?65:80;
  group.append(svg('rect',{x,y:75,width,height:20,rx:3,fill:action,stroke:'#ffffff',opacity:.8}));
  caption(values.get('Button '+(index+1))??button,x+width/2,85,8);
 });
 return group;
}
function drawIos6Pin(pin,style){
 const group=svg('g',{transform:'scale(16 2.56)',opacity:style.opacity??1});
 const id='ios6-pin-'+(++keyboardGradientSequence),defs=svg('defs',{}),paint=svg('linearGradient',{id,x1:'0%',x2:'0%',y1:'0%',y2:'100%'});
 paint.append(svg('stop',{offset:'0%','stop-color':style.fill}),svg('stop',{offset:'100%','stop-color':pin.bottom}));defs.append(paint);
 group.append(defs,svg('rect',{width:10,height:25,fill:'transparent'}),svg('path',{d:'M5 10V25',fill:'none',stroke:'#666666','stroke-width':1.5}));
 group.append(svg('ellipse',{cx:5,cy:5,rx:5,ry:5,fill:`url(#${id})`,stroke:style.stroke,opacity:.9}));
 group.append(svg('ellipse',{cx:3.5,cy:3,rx:1.5,ry:1.5,fill:'#ffffff',opacity:.5}));
 return group;
}
function drawIos6Media(template,style,data){
 if(template.name==='URL bar')return drawIos6Artwork(template,style,data);
 const {artwork,width}=template,parts=artwork.parts.slice();
 const position=width*(.1+.8*progressValue(data,'Position',20)/100);
 const progress=parts.at(-3),thumb=parts.at(-2);
 parts[parts.length-3]=[progress[0],`M${position} 35L${position} 40L19.9 40A2.5 2.5 0 0 1 19.9 35Z`,...progress.slice(2)];
 parts[parts.length-2]=[thumb[0],position-5,...thumb.slice(2)];
 return drawIos6Artwork({...template,artwork:{...artwork,parts}},style,data);
}
function drawIos6Progress(template,style,data){
 const {width,height,cloud,thumb,label}=template;
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 const defs=svg('defs',{});
 const gradient=(top,bottom)=>{
  const id='ios6-progress-'+(++keyboardGradientSequence),paint=svg('linearGradient',{id,x1:'0%',x2:'0%',y1:'0%',y2:'100%'});
  paint.append(svg('stop',{offset:'0%','stop-color':top}),svg('stop',{offset:'100%','stop-color':bottom}));defs.append(paint);return `url(#${id})`;
 };
 const left=label?width*.1:0,span=width-left*2,y=height*(label ? .65 : .5);
 const position=left+span*progressValue(data,'Position',template.position)/100;
 const track=cloud?'#5c6e86':label?gradient('#003377','#96d1ff'):gradient('#444444','#ffffff');
 const progress=cloud?'#8ad155':label?gradient('#ffffff','#aaaaaa'):gradient('#96d1ff','#003377');
 group.append(defs,svg('rect',{width,height,fill:label?gradient('#00ccff','#0066cc'):'transparent'}));
 group.append(svg('rect',{x:left,y:y-2.5,width:span,height:5,rx:cloud?0:2.5,fill:track}));
 if(position>left){
  const radius=Math.min(2.5,(position-left)/2);
  const d=`M${left+radius} ${y-2.5}H${position}V${y+2.5}H${left+radius}A${radius} 2.5 0 0 1 ${left+radius} ${y-2.5}Z`;
  group.append(cloud?svg('rect',{x:left,y:y-2.5,width:position-left,height:5,fill:progress}):thumb?svg('path',{d,fill:progress}):svg('rect',{x:left,y:y-2.5,width:position-left,height:5,rx:radius,fill:progress}));
 }
 if(thumb)group.append(svg('circle',{cx:position,cy:y,r:5,fill:gradient('#ffffff','#444444'),stroke:'#999999'}));
 return group;
}
function drawIos6ScreenControl(template,style,data){
 const {width,height,type,fields}=template;
 const value=key=>data?.find(([name])=>name===key)?.[1]??fields.find(([name])=>name===key)?.[1];
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 const {fill,stroke}=style;
 const line={stroke,'stroke-width':style['stroke-width']??1,'stroke-dasharray':style['stroke-dasharray']??'none'};
 group.append(svg('rect',{width,height,fill:'transparent'}));
 if(type==='grid'){
  const count=key=>Math.min(1000,Math.max(1,Math.trunc(Number(value(key))||3)));
  const columns=count('Columns'),rows=count('Rows');
  const w=width/(columns*1.5-.5),h=height/(rows*1.5-.5);
  for(let index=0;index<Math.min(1000,columns*rows);index++){
   const x=Math.floor(index/rows)*w*1.5,y=index%rows*h*1.5;
   group.append(svg('rect',{x,y,width:w,height:h,fill,...line}),
    svg('path',{d:`M${x} ${y}l${w} ${h}m0 ${-h}l${-w} ${h}`,fill:'none',...line}));
  }
  return group;
 }
 if(type==='home'||type==='page'){
  const r=Math.min(height/2,width*.05),cy=height/2;
  const active=Math.min(4,Math.max(1,Math.trunc(Number(value('Active indicator'))||1)));
  for(const [index,cx] of [r,width*.35,width*.65,width-r].entries()){
   const color=index+1===active?stroke:fill;
   if(type==='home'&&index===0){
    group.append(svg('circle',{cx:r*.8,cy:cy-r*.2,r:r*.6,fill:'none',...line,stroke:color}),
     svg('path',{d:`M${r*1.15} ${cy+r*.25}L${r*1.6} ${cy+r*.8}`,...line,stroke:color}));
   }else group.append(svg('circle',{cx,cy,r,fill:color}));
  }
  return group;
 }
 const area=type==='area',bar=type==='bar';
 const x=area?10:0,w=area?40:width,h=area?27.5:height;
 const body=bar?h:h-7.5,r=5;
 const id='ios6-screen-gloss-'+(++keyboardGradientSequence);
 const defs=svg('defs',{}),gradient=svg('linearGradient',{id,x1:0,x2:0,y1:0,y2:1});
 gradient.append(svg('stop',{offset:0,'stop-color':'#ffffff','stop-opacity':.8}),
  svg('stop',{offset:1,'stop-color':'#ffffff','stop-opacity':.1}));
 defs.append(gradient);group.append(defs);
 const gloss=`url(#${id})`;
 if(area){
  const color=value('Area color');
  group.append(svg('rect',{y:h,width,height:height-h,fill:/^#[0-9a-f]{6}$/i.test(color)?color:'#2266ff',
   opacity:progressValue(data,'Area opacity',30)/100}));
 }
 if(bar){
  group.append(svg('rect',{width:w,height:h,fill,...line}),
   svg('rect',{width:w,height:h/2,fill:gloss}));
 }else{
  const top=`M0 ${r}A${r} ${r} 0 0 1 ${r} 0H${w-r}A${r} ${r} 0 0 1 ${w} ${r}`;
  const transform=`translate(${x} 0)`;
  group.append(svg('path',{d:`${top}V${body-r}A5 5 0 0 1 ${w-r} ${body}H${w/2+7.5}L${w/2} ${h}L${w/2-7.5} ${body}H${r}A5 5 0 0 1 0 ${body-r}Z`,transform,fill,...line}),
   svg('path',{d:`${top}V${body/2}H0Z`,transform,fill:gloss}));
 }
 const caption=svg('text',{x:x+w/2,y:body/2,fill:'#ffffff','font-size':bar?10:9,'text-anchor':'middle','dominant-baseline':'central'});
 caption.textContent=value('Text');group.append(caption);
 return group;
}
function drawKubernetes(template,style,data){
 const group=svg('g',{transform:'scale(3.2 1.3333333333)',opacity:style.opacity??1});
 const appendVector=([width,height,d],box,fill)=>{
  const [x,y,w,h]=box;
  const vector=svg('svg',{x,y,width:w,height:h,viewBox:`0 0 ${width} ${height}`});
  vector.append(svg('path',{d,fill}));group.append(vector);
 };
 appendVector(kubernetesFrame,[0,0,50,48],style.stroke);
 appendVector(kubernetesFrame,[1.5,1.44,47,45.12],style.fill);
 appendVector(template.glyph,template.box,style.stroke);
 if(template.label){
  const label=data?.find(([key])=>key==='Icon label')?.[1]??template.label;
  const lines=label.split('\n');
  const text=svg('text',{x:25,y:48*template.labelY,fill:style.stroke,'font-size':9.6,'text-anchor':'middle','dominant-baseline':'central'});
  lines.forEach((line,index)=>{
   const span=svg('tspan',{x:25,y:48*template.labelY+(index-(lines.length-1)/2)*9.6});
   span.textContent=line;text.append(span);
  });
  group.append(text);
 }
 return group;
}
function drawSitemap(template,style){
 const group=svg('g',{transform:'scale(.2666666667 .1828571429)',opacity:style.opacity??1});
 group.append(svg('path',{d:sitemapBase,fill:style.fill,stroke:style.stroke,
  'stroke-width':style['stroke-width']??1,'stroke-dasharray':style['stroke-dasharray']??'none','vector-effect':'non-scaling-stroke'}),
  svg('path',{d:template.icon,...sitemapIconStyle}));
 return group;
}
function drawMockupButton(template,style,data){
 const {width,height,bar,toggle,fields}=template;
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 const value=key=>data?.find(([name])=>name===key)?.[1]??fields.find(([name])=>name===key)?.[1];
 const frame={fill:style.fill,stroke:style.stroke,'stroke-width':style['stroke-width']??1};
 const caption=(text,x,y,color='#ffffff',size=17)=>{
  const label=svg('text',{x,y,fill:color,'font-size':size,'font-weight':700,'text-anchor':'middle','dominant-baseline':'central'});
  label.textContent=text;group.append(label);
 };
 if(bar){
  const vertical=bar==='vertical',w=vertical?width:width/4,h=vertical?height/4:height;
  const active=Math.max(1,Math.min(4,Math.trunc(Number(value('Selected button'))||1)));
  group.append(svg('rect',{width,height,rx:10,...frame}));
  for(let i=0;i<4;i++){
   const x=vertical?0:i*w,y=vertical?i*h:0;
   if(i+1===active){
    const edge=i===0||i===3;
    group.append(svg('rect',{x,y,width:w,height:h,rx:edge?10:0,fill:'#008cff'}));
    if(edge)group.append(svg('rect',vertical?{x,y:y+(i===0?10:0),width:w,height:h-10,fill:'#008cff'}:
     {x:x+(i===0?10:0),y,width:w-10,height:h,fill:'#008cff'}));
   }
   if(i)group.append(svg('path',{d:vertical?`M0 ${y}H${width}`:`M${x} 0V${height}`,stroke:style.stroke,fill:'none'}));
   caption(value('Button '+(i+1)),x+w/2,y+h/2,i+1===active?'#ffffff':'#666666');
  }
 }else if(toggle){
  const on=value('State').trim().toLowerCase()!=='off';
  const x=on?0:width*.25,w=width*.75;
  group.append(svg('rect',{width,height,rx:10,...frame}),
   svg('rect',{x,width:w,height,rx:10,...frame,fill:on?'#008cff':frame.fill}));
  caption(value(on?'On text':'Off text'),x+w/2,height/2,on?'#ffffff':'#999999');
 }else{
  if(value('Style').trim().toLowerCase()==='chevron'){
   group.append(svg('path',{d:'M0 5A5.58 5.555 0 0 1 5.01 0H115.2A10.83 10.8 0 0 1 120.21 1.995L148.5 22.925A13.5 5 0 0 1 148.5 27.075L120.21 47.84A10.83 10.8 0 0 1 115.2 50H5.01A5.58 5.555 0 0 1 0 45Z',...frame}));
  }else group.append(svg('rect',{width,height,rx:10,...frame}));
  if(template.name==='Formatted Button'){
   caption(value('Main Text'),75,18,'#ffffff',16);
   caption(value('Sub Text'),75,35,'#ffffff',12);
  }else caption(value('Text'),75,25);
 }
 return group;
}
function drawMockupContainer(template,style,data){
 const {width,height,type,fields}=template;
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 const blue='#008cff',gray='#666666';
 const value=key=>data?.find(([name])=>name===key)?.[1]??fields.find(([name])=>name===key)?.[1];
 const rect=(x,y,w,h,attrs={})=>group.append(svg('rect',{x,y,width:w,height:h,fill:style.fill,stroke:style.stroke,...attrs}));
 const caption=(key,x,y,attrs={})=>{
  const label=svg('text',{x,y,fill:gray,'font-size':17,'dominant-baseline':'central','text-anchor':'middle',...attrs});
  label.textContent=value(key);group.append(label);
 };
 const artwork=mockupContainerArtwork[type];
 if(artwork){
  const video=type==='VideoPlayer';
  artwork.forEach(([[tag,attrs],fill,stroke,lineWidth,cap,join],index)=>{
   if(video&&index>0&&index<5)return;
   group.append(svg(tag,{...attrs,fill:fill==='#ffffff'?style.fill:fill,stroke:stroke===gray?style.stroke:stroke,
    'stroke-width':lineWidth,'stroke-linecap':cap,'stroke-linejoin':join}));
  });
  if(video){
   const x=8+284*progressValue(data,'Position',20)/100;
   group.append(svg('path',{d:`M0 170H${x}`,stroke:blue}),svg('path',{d:`M${x} 170H300`,stroke:'#c4c4c4'}));
   for(const r of [8,4])group.append(svg('circle',{cx:x,cy:170,r,fill:style.fill,stroke:style.stroke,'stroke-width':r/8}));
  }
  if(type==='Window')caption('Title',10,15,{'text-anchor':'start'});
  if(type==='BrowserWindow'){
   caption('Tab',60,25,{'text-anchor':'start'});
   caption('Address',130,73,{'text-anchor':'start'});
  }
 }else if(type==='accordion'){
  const active=Math.min(4,Math.max(1,Math.trunc(Number(value('Expanded group'))||3)));
  let y=0;
  for(let i=1;i<=4;i++){
   rect(0,y,width,26,i===active?{fill:blue,stroke:blue}:{});
   caption('Group '+i,width/2,y+13,{fill:i===active?'#ffffff':gray,'font-weight':700});
   y+=26;
   if(i===active){rect(0,y,width,116);y+=116;}
  }
 }else if(type==='group'){
  rect(0,10,width,height-10,{rx:5});rect(5,0,90,30,{rx:6,fill:blue,stroke:'none'});
  caption('Title',11,15,{fill:'#ffffff','text-anchor':'start'});
 }else if(type==='horizontal'||type==='vertical'){
  const vertical=type==='vertical',active=Math.min(3,Math.max(1,Math.trunc(Number(value('Selected tab'))||2)));
  rect(vertical?67:0,vertical?0:32,vertical?333:width,vertical?height:168);
  for(let i=1;i<=3;i++){
   const x=vertical?0:10+(i-1)*65,y=vertical?10+(i-1)*30:0;
   rect(x,y,60,25,i===active?{fill:blue,stroke:blue}:{});
   caption('Tab '+i,x+30,y+12.5,{fill:i===active?'#ffffff':gray});
  }
  rect(vertical?60:0,vertical?0:25,vertical?7:width,vertical?height:7,{fill:blue,stroke:blue});
 }else{
  rect(0,0,width,height);rect(0,0,width,30,{fill:'none'});
  caption('Title',8,15,{'text-anchor':'start'});
  group.append(svg('circle',{cx:width-15,cy:15,r:10,fill:'none',stroke:blue}));
  const message=svg('text',{x:width/2,y:49,fill:gray,'font-size':17,'text-anchor':'middle'});
  value('Message').split('\n').forEach((line,index)=>{
   const span=svg('tspan',{x:width/2,dy:index?20:0});span.textContent=line;message.append(span);
  });
  group.append(message);
  const buttons=type==='dialog'?[['Cancel',17.5,90],['OK',142.5,90]]:[['OK',65,120]];
  for(const [key,x,w] of buttons){
   rect(x,height-33,w,25,{stroke:'#c4c4c4'});
   caption(key,x+w/2,height-20.5,{'font-size':16});
  }
 }
 return group;
}
function drawMockupFormComposite(group,cells,style,get,calendar){
 for(const {x,y,w,h,type,field,value,style:original} of cells){
  let paint=original;
  if(calendar&&y>=48&&y<=128&&(y<128||x<=50)&&/^\d+$/.test(value)){
   const active=Number(value)===Number(get('Selected day'));
   paint={...paint,fillColor:active?'#008cff':'#ffffff',strokeColor:active?'#ff0000':'#999999',
    fontColor:active?'#ffffff':'#999999',strokeWidth:active?2:1};
  }
  if(type==='line'){
   group.append(svg('path',{d:`M${x} ${y+h/2}H${x+w}`,stroke:paint.strokeColor,'stroke-width':paint.strokeWidth??1}));
   continue;
  }
  if(type==='rrect'){
   const base=x===0&&y===0;
   group.append(svg('rect',{x,y,width:w,height:h,rx:paint.rSize??0,fill:base?style.fill:paint.fillColor??'#ffffff',
    stroke:base?style.stroke:paint.strokeColor??'none','stroke-width':paint.strokeWidth??1}));
  }
  const content=field?get(field):value;
  if(!content)continue;
  const {align='center',fontSize=12,verticalAlign}=paint;
  const tx=align==='left'?x+Number(paint.spacingLeft??0):align==='right'?x+w-Number(paint.spacingRight??0):x+w/2;
  const label=svg('text',{x:tx,y:verticalAlign==='top'?y+3:y+h/2,'font-size':fontSize,fill:paint.fontColor??'#666666',
   'text-anchor':{left:'start',right:'end',center:'middle'}[align],'dominant-baseline':verticalAlign==='top'?'hanging':'central',
   'font-weight':Number(paint.fontStyle)&1?700:400,'text-decoration':Number(paint.fontStyle)&4?'underline':'none'});
  if(verticalAlign==='top'){
   const lines=content.split('\n').flatMap(line=>wrapLabel(line,Math.floor((w-8)/(fontSize*.58))));
   lines.slice(0,Math.floor((h-5)/(fontSize*1.2))).forEach((line,i)=>{
    const span=svg('tspan',{x:tx,dy:i?fontSize*1.2:0});span.textContent=line;label.append(span);
   });
  }else label.textContent=content;
  group.append(label);
 }
}
function drawMockupForm(template,style,data){
 const {width,height,type,fields}=template;
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 const vertical=height>width&&(type==='slider'||type==='splitter');
 const surface=vertical?svg('g',{transform:`translate(0 ${height}) rotate(-90)`}):group;
 if(vertical)group.append(surface);
 const w=vertical?height:width,h=vertical?width:height;
 const {fill,stroke}=style;
 const get=key=>data?.find(([name])=>name===key)?.[1]??fields.find(([name])=>name===key)?.[1];
 const rect=(x,y,width,height,attrs={})=>surface.append(svg('rect',{x,y,width,height,fill,stroke,...attrs}));
 const path=(d,attrs={})=>surface.append(svg('path',{d,fill:'none',stroke,...attrs}));
 const circle=(cx,cy,r,attrs={})=>surface.append(svg('circle',{cx,cy,r,fill,stroke,...attrs}));
 const text=(key,x,y,attrs={})=>{
  const label=svg('text',{x,y,fill:'#666666','font-size':17,'dominant-baseline':'central',...attrs});
  label.textContent=get(key);surface.append(label);
 };
 rect(0,0,w,h,{fill:'transparent',stroke:'none'});
 if(mockupFormComposites[type]){
  drawMockupFormComposite(group,mockupFormComposites[type],style,get,type==='Calendar');
 }else if(type.startsWith('toolbar')){
  for(const [tag,attrs,content] of mockupFormattingArtwork[Number(type.at(-1))-1]){
   const element=svg(tag,attrs);
   if(content!==undefined)element.textContent=content;
   group.append(element);
  }
 }else if(type==='wedge'){
  const active=Math.min(3,Math.max(1,Math.trunc(Number(get('Selected tab'))||2)));
  for(let i=1;i<=3;i++){
   const x=10+(i-1)*75;
   path(`M${x} 30V0H${x+70}V30`,{fill:i===active?'#008cff':fill,stroke:i===active?'#008cff':'#666666'});
   text('Tab '+i,x+5,15,i===active?{fill:'#ffffff'}:{});
  }
 }else if(type==='checkbox'||type==='radio'){
  const radio=type==='radio',count=fields.length-1,row=h/count;
  const checked=radio?[Number(get('Selected'))]:get('Checked').split(',').map(Number);
  for(let i=1;i<=count;i++){
   const y=(i-.5)*row,active=checked.includes(i);
   const mark={fill:active?'#aaaaaa':'#eeeeee',stroke:active?'#444444':stroke};
   if(radio){
    circle(7.5,y,7.5,mark);
    if(active)circle(7.5,y,4.5,{fill:'#444444',stroke:'none'});
   }else{
    rect(0,y-7.5,15,15,mark);
    if(active)path(`M3 ${y}l3 3 6 -6`,{stroke:'#444444','stroke-width':2});
   }
   text((radio?'Setting ':'Option ')+i,19,y);
  }
 }else if(type==='color'){
  const color=get('Color');
  rect(0,0,w,h,{rx:2});
  rect(4,4,32,32,{fill:/^#[\da-f]{6}$/i.test(color)?color:'#aaddff',stroke:'none'});
  path('M30 30H40V38Q40 40 38 40H30Z',{fill:'#ffffff',stroke:'none'});
  path('M30.8 30.8L35 39.2L39.2 30.8Z',{fill:'#999999',stroke:'none'});
  rect(0,0,w,h,{rx:2,fill:'none'});
 }else if(type==='slider'){
  const position=progressValue(data,'Position',20)/100;
  path(`M0 15H${w}`);path(`M0 15H${w*position}`,{stroke:'#ddeeff'});
  circle(5+(w-10)*position,15,10);
 }else if(type==='splitter'){
  rect(0,0,w,h,{stroke:'none'});path(`M0 0H${w}M0 10H${w}`);
  for(const x of [w/2-15,w/2,w/2+15])circle(x,5,2,{fill:stroke,stroke:'none'});
 }else{
  rect(0,0,w,h,{rx:type==='combo'?5:0});
  if(type==='menu'){
   fields.forEach(([key],i)=>{
    if(i)path(`M${i*90} 0V30`);
    text(key,45+i*90,15,{'text-anchor':'middle'});
   });
  }else if(type==='list'){
   path('M0 30H150');text('Title',75,15,{fill:'#008cff','text-anchor':'middle'});
   for(let i=1;i<=4;i++){
    if(Number(get('Selected'))===i)rect(1,10+i*20,148,20,{fill:'#ddeeff',stroke:'none'});
    text('Item '+i,7,20+i*20);
   }
  }else if(type==='spinner'){
   rect(0,0,127.5,60,{fill:'#ffffff'});
   path('M127.5 30H150');
   path('M132 20L138.75 10L145.5 20ZM132 40L138.75 50L145.5 40Z',{fill:'#ffffff',stroke:'none'});
   text('Value',63.75,30,{'text-anchor':'middle'});
  }else{
   if(type==='combo'){
    path('M120 0H145Q150 0 150 5V25Q150 30 145 30H120Z',{fill:'#aaddff'});
    path('M128 10L135 20L142 10Z',{fill:'#ffffff',stroke:'none'});
   }
   if(type==='search'){
    circle(w-10,h/2-3,5,{fill:'none',stroke:'#008cff'});
    path(`M${w-19} ${h/2+9}L${w-13} ${h/2+1}`,{stroke:'#008cff'});
   }
   text('Text',5,h/2);
  }
 }
 return group;
}
function drawMockupGraphic(template,style,data){
 const {width:w,height:h,type,fields}=template;
 const group=svg('g',{transform:`scale(${160/w} ${64/h})`,opacity:style.opacity??1});
 const get=key=>data?.find(([name])=>name===key)?.[1]??fields.find(([name])=>name===key)?.[1];
 const parse=(key,tupleSize=1)=>{
  const rows=get(key).split(',').slice(0,60).map(row=>row.trim().split(/\s+/).filter(Boolean).map(Number));
  return rows.filter(row=>row.length===tupleSize&&row.every(Number.isFinite));
 };
 const clamp=(value,max=100)=>Math.min(max,Math.max(0,value));
 const strokeWidth=style['stroke-width']??template.lineWidth;
 const line=(d,stroke='#666666',width=2*strokeWidth)=>group.append(svg('path',{d,fill:'none',stroke,'stroke-width':width}));
 const rect=(x,y,width,height,fill,stroke='none')=>group.append(svg('rect',{x,y,width,height,fill,stroke,'stroke-width':strokeWidth}));
 const transparentBackground=['map','gauge','icon','grid','pie'].includes(type);
 rect(0,0,w,h,transparentBackground?'transparent':style.fill);
 if(type==='map'){
  const artwork=svg('g',{transform:`scale(${w/251} ${h/251})`});
  const paint=Object.fromEntries(fields.map(([key,fallback])=>{
   const value=get(key);
   return [key,/^(?:#[0-9a-f]{6}|none)$/i.test(value)?value:fallback];
  }));
  for(const [tag,attrs] of mockupMapArtwork){
   artwork.append(svg(tag,{...attrs,fill:paint[attrs.fill]??attrs.fill,stroke:paint[attrs.stroke]??attrs.stroke}));
  }
  group.append(artwork);
  return group;
 }
 const caption=(value,x,y,anchor='middle',size=12)=>{
  const label=svg('text',{x,y,fill:'#666666','font-size':size,'text-anchor':anchor,'dominant-baseline':'central'});
  label.textContent=value;group.append(label);
 };
 if(type==='gauge'){
  group.append(svg('circle',{cx:50,cy:50,r:50,fill:style.fill}));
  for(const [d,fill] of [
   ['M5 50A40 40 0 0 1 95 50H100A50 50 0 0 0 0 50Z','#ddeeff'],
   ['M5 50A45 45 0 0 0 18.2 81.8L14.6 85.4A50 50 0 0 1 0 50Z','#bbddff'],
   ['M100 50A50 50 0 0 1 85.4 85.4L81.8 81.8A45 45 0 0 0 95 50Z','#99ccff'],
  ])group.append(svg('path',{d,fill}));
  const angle=225+2.7*progressValue(data,'Position',25);
  group.append(svg('path',{d:'M50 12L55 50A5 5 0 0 1 50 55A5 5 0 0 1 45 50Z',fill:'#008cff',transform:`rotate(${angle} 50 50)`}));
  rect(49,49,2,2,style.fill);
  group.append(svg('circle',{cx:50,cy:50,r:50,fill:'none',stroke:style.stroke,'stroke-width':strokeWidth}));
  line('M14.6 85.4L21.9 78.1M85.4 85.4L78.1 78.1',style.stroke,strokeWidth);
  caption(get('Title'),50,30);caption(get('Minimum'),20,85,'start');caption(get('Maximum'),80,85,'end');
  return group;
 }
 if(type==='gantt'){
  const headers=[['Number heading',0,20],['Task heading',20,40],['Start heading',60,130],['Effort heading',190,50]];
  rect(0,0,w,h,'none',style.stroke);
  for(const [title,x,width] of headers){
   rect(x,0,width,40,style.fill,style.stroke);caption(get(title),x+width/2,20);
  }
  for(const [key,x,width] of [['Week 1',240,210],['Week 2',450,150]]){
   rect(x,0,width,20,style.fill,style.stroke);caption(get(key),x+width/2,10);
  }
  for(let i=0;i<12;i++){
   const x=240+i*30;rect(x,20,30,20,style.fill,style.stroke);caption(get('Day '+(i+1)),x+15,30);
  }
  rect(0,40,240,260,style.fill,style.stroke);
  for(let x=240;x<w;x+=60)rect(x,40,60,260,style.fill,style.stroke);
  for(let i=1;i<=4;i++){
   const y=30+i*20;
   ['Number','Task','Start','Effort'].forEach((key,j)=>{
    const [,x,width]=headers[j];caption(get(key+' '+i),x+width/2,y);
   });
   const [[offset,length]=[]]=parse('Bar '+i,2);
   if(offset!==undefined){
    const start=clamp(offset,360);
    rect(240+start,y-5,clamp(length,360-start),10,'#aaddff');
   }
  }
  return group;
 }
 if(type==='plot'){
  const size=Math.min(w,h)*.03;
  for(const [key,color] of [['Squares','#99aaff'],['Triangles','#0022ff'],['Diamonds','#008cff']]){
   for(const [px,py] of parse(key,2)){
    const x=w*clamp(px)/100,y=h*(1-clamp(py)/100);
    if(key==='Squares')rect(x-size/2,y-size/2,size,size,color,'#aaaaaa');
    else{
     const r=size*(key==='Triangles'?.5:.75);
     const d=key==='Triangles'?`M${x} ${y-r}l${r} ${2*r}h${-2*r}Z`:
      `M${x} ${y-r}l${r} ${r}l${-r} ${r}l${-r} ${-r}Z`;
     group.append(svg('path',{d,fill:color,stroke:'#aaaaaa'}));
    }
   }
  }
  line(`M0 0V${h}H${w}`);
  return group;
 }
 if(type==='icon'||type==='grid'){
  const columns=type==='icon'?1:Math.max(1,Math.min(20,Math.trunc(Number(get('Columns'))||3)));
  const rows=type==='icon'?1:Math.max(1,Math.min(20,Math.trunc(Number(get('Rows'))||3)));
  const bw=w/(columns*1.5-.5),bh=h/(rows*1.5-.5);
  for(let row=0;row<rows;row++)for(let col=0;col<columns;col++){
   const x=col*bw*1.5,y=row*bh*1.5;
   rect(x,y,bw,bh,style.fill,style.stroke);
   line(`M${x} ${y}l${bw} ${bh}M${x} ${y+bh}l${bw} ${-bh}`,style.stroke,strokeWidth);
  }
  return group;
 }
 if(type==='pie'){
  const values=get('Values').split(',').slice(0,60).map(value=>Math.min(1e12,Math.max(0,Number.parseInt(value,10)||0)));
  const colors=get('Colors').split(',').map(color=>color.trim());
  const total=values.reduce((sum,value)=>sum+value,0),rx=w/2,ry=h/2;
  group.append(svg('ellipse',{cx:rx,cy:ry,rx,ry,fill:style.fill,stroke:style.stroke,'stroke-width':strokeWidth}));
  let angle=0;
  const point=a=>[rx-rx*Math.sin(a),ry-ry*Math.cos(a)];
  for(const [index,value] of values.entries()){
   if(!value)continue;
   const part=value/total,next=angle+part*Math.PI*2;
   const end=part===.5?angle+.501*Math.PI*2:next;
   const fill=/^#[\da-f]{6}$/i.test(colors[index]??'')?colors[index]:'#ff0000';
   group.append(part===1?svg('ellipse',{cx:rx,cy:ry,rx,ry,fill,stroke:style.stroke,'stroke-width':strokeWidth}):
    svg('path',{d:`M${rx} ${ry}L${point(end).join(' ')}A${rx} ${ry} 0 ${part>=.5?1:0} 1 ${point(angle).join(' ')}Z`,fill,stroke:style.stroke,'stroke-width':strokeWidth}));
   angle=next;
  }
  return group;
 }
 const colors=['#008cff','#dddddd'];
 const series=['Series 1','Series 2'].map(key=>parse(key,type==='bubble'?3:1));
 if(type==='bubble'){
  series.forEach((points,i)=>points.forEach(([x,y,r])=>group.append(svg('circle',{
   cx:w*clamp(x)/100,cy:h*(1-clamp(y)/100),r:Math.min(w,h)*clamp(r,50)/100,fill:colors[i],
  }))));
 }else{
  const values=series.map(entries=>entries.flat().map(value=>clamp(value)/100));
  const count=Math.max(1,...values.map(row=>row.length));
  if(type==='line'){
   for(const i of [1,0]){
    const points=values[i].map((value,index)=>`${w*.9*index/Math.max(1,count-1)},${h*(1-value)}`);
    if(points.length)group.append(svg('polyline',{points:points.join(' '),fill:'none',stroke:colors[i],'stroke-width':2*strokeWidth}));
   }
  }else{
   const horizontal=type==='bar',axis=horizontal?h:w,band=axis/(count+1),size=band*.2;
   values.forEach((entries,i)=>entries.forEach((value,index)=>{
    const position=band*(index+.8)+i*size;
    if(horizontal)rect(0,position,w*value,size,colors[i]);
    else rect(position,h*(1-value),size,h*value,colors[i]);
   }));
  }
 }
 line(`M0 0V${h}H${w}`);
 return group;
}
function drawMockupMarkup(template,style,dimensions=template){
 const {type,vertical}=template;
 const {width,height}=dimensions;
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 group.append(svg('rect',{width,height,fill:'transparent'}));
 const w=vertical?height:width,h=vertical?width:height;
 const mid=h/2;
 const radius=Math.min(w/8,mid);
 const arc=`A${radius} ${radius} 0 0`;
 let d=mockupMarkupPaths[type];
 if(type==='brace')d=`M0 ${mid+radius}${arc} 1 ${radius} ${mid}H${w/2-radius}${arc} 0 ${w/2} ${mid-radius}${arc} 0 ${w/2+radius} ${mid}H${w-radius}${arc} 1 ${w} ${mid+radius}`;
 if(type==='line')d=`M0 ${mid}H${w}`;
 if(type==='scratch'||type==='cross'){
  let coordinate=0;
  d=d.replace(/-?\d+(?:\.\d+)?/g,value=>Number(value)*(coordinate++%2?h/100:w/200));
 }
 const attrs={d,fill:type==='cross'?style.fill:'none',stroke:style.stroke,
  'stroke-width':style['stroke-width']??1,'stroke-dasharray':style['stroke-dasharray']??'none'};
 if(vertical)attrs.transform=`translate(0 ${height}) rotate(-90)`;
 group.append(svg('path',attrs));
 return group;
}
function drawMockupMisc(template,style,data,dimensions=template){
 const {type,fields}=template;
 const {width,height}=['Progress','VolumeSlider','Ruler','Rating','PlaybackControls'].includes(type)?dimensions:template;
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 group.append(svg('rect',{width,height,fill:'transparent'}));
 const value=key=>data?.find(([name])=>name===key)?.[1]??fields.find(([name])=>name===key)?.[1];
 const color=key=>{
  const paint=value(key);
  return /^(?:#[0-9a-f]{6}|none)$/i.test(paint)?paint:fields.find(([field])=>field===key)[1];
 };
 const caption=(parent,text,x,y,anchor='middle',size=15)=>{
  const label=svg('text',{x,y,fill:'#999999','font-size':size,'text-anchor':anchor,'dominant-baseline':'central'});
  label.textContent=text;parent.append(label);
 };
 if(type==='Ruler'){
  const w=template.vertical?height:width,h=template.vertical?width:height;
  const surface=template.vertical?svg('g',{transform:`translate(0 ${height}) rotate(-90)`}):group;
  if(template.vertical)group.append(surface);
  const stroke={'stroke-width':style['stroke-width']??1,stroke:style.stroke};
  surface.append(svg('rect',{width:w,height:h,fill:style.fill,...stroke}));
  const tickSetting=Number(value('Major tick spacing'));
  const spacing=Math.max(1,(Number.isFinite(tickSetting)?tickSetting:100)/10),unit=Number(value('Unit value'));
  const down=template.facing==='down',edge=down?h:0,sign=down?1:-1;
  let d='';
  for(let i=1;i<=10000&&i*spacing<w;i++){
   const x=i*spacing,length=i%10===0?10:i%5===0?6:4;
   d+=`M${x} ${edge-sign*length}v${sign*length}`;
   const label=i*Math.round(100*unit)/1000;
   if(i%10===0&&Number.isFinite(label)&&label!==0)caption(surface,label,x,(h-sign*10)/2,'middle',12);
  }
  surface.append(svg('path',{d,fill:'none',...stroke}));
  return group;
 }
 if(type==='Revision'||type==='Status'){
  group.append(svg('rect',{width,height,fill:style.fill,stroke:style.stroke}));
  if(type==='Revision'){
   group.append(svg('path',{d:'M0 25H400M0 50H400M50 25V75M200 25V75',fill:'none',stroke:style.stroke}));
   caption(group,value('Title'),200,12.5,'middle',17);
   const columns=[25,125,300];
   fields.slice(1).forEach(([key],i)=>caption(group,value(key),columns[i%3],i<3?37.5:62.5,'middle',17));
  }else{
   for(const [key,x,w] of [['Status',5,195],['Text 2',205,100],['Text 3',310,115]]){
    group.append(svg('rect',{x,y:5,width:w,height:20,rx:5,fill:'#ddeeff'}));
    caption(group,value(key),x+5,15,'start');
   }
   group.append(svg('circle',{cx:485,cy:15,r:10,fill:'none',stroke:'#008cff'}),
    svg('path',{d:'M445 25H465',stroke:'#008cff'}));
  }
  return group;
 }
 if(type==='Pin'){
  const id='mockup-pin-'+(++keyboardGradientSequence);
  const defs=svg('defs',{}),gradient=svg('linearGradient',{id,x1:'0%',x2:'0%',y1:'0%',y2:'100%'});
  gradient.append(svg('stop',{offset:'0%','stop-color':style.fill}),svg('stop',{offset:'100%','stop-color':color('Shade')}));
  defs.append(gradient);
  group.append(defs,svg('path',{d:'M5 10V25',stroke:color('Stem color'),'stroke-width':3}),
   svg('ellipse',{cx:5,cy:5,rx:5,ry:5,fill:`url(#${id})`,stroke:style.stroke,'stroke-width':style['stroke-width']??2,opacity:.9}),
   svg('ellipse',{cx:3.5,cy:3.5,rx:1.5,ry:1.5,fill:color('Highlight'),opacity:.5}));
  return group;
 }
 if(type==='Progress'||type==='VolumeSlider'){
  const volume=type==='VolumeSlider';
  const w=volume?Math.max(87.5,width)-32.5:width;
  const center=volume?Math.max(25,height)/2:height/2;
  const h=volume?7.5:10,y=center-h/2;
  const position=w*progressValue(data,'Position',80)/100;
  const stroke={'stroke-width':style['stroke-width']??1,stroke:style.stroke};
  const progress=color('Progress color');
  group.append(svg('rect',{x:0,y,width:w,height:h,rx:5,fill:style.fill,...(!volume?stroke:{})}));
  if(position>0)group.append(svg('rect',{x:0,y,width:position,height:h,rx:5,fill:progress,...(!volume?stroke:{})}));
  if(volume)group.append(svg('circle',{cx:position,cy:center,r:6.25,fill:progress,...stroke}));
 }
 if(type==='Rating'){
  const scale=Math.min(1000,Math.max(0,Math.trunc(Number(value('Scale'))||0)));
  const grade=Math.min(1000,Math.max(0,Math.trunc(Number(value('Grade'))||0)));
  const size=height;
  const heart=value('Symbol').trim().toLowerCase()==='heart';
  const d=heart?'M.519 .947C.558 .908 .778 .682 .916 .54C1.039 .414 1.036 .229 .924 .115C.812 0 .631 0 .519 .115C.408 0 .227 0 .115 .115C.03 .229 0 .414 .123 .54Z':
   'M0 .33H.364L.475 0L.586 .33H.95L.66 .551L.775 .9L.475 .684L.175 .9L.29 .551Z';
  const empty=color('Empty symbol color');
  for(let i=0;i<Math.max(scale,grade);i++)group.append(svg('path',{d,fill:i<grade?style.fill:empty,stroke:style.stroke,
   'stroke-width':(style['stroke-width']??1)/size,transform:`translate(${i*size*1.5} 0) scale(${size})`}));
 }
 for(const [[tag,attrs],fill,stroke,weight,cap,join,caption] of mockupMiscArtwork[type]??[]){
  const playbackPaint=type==='PlaybackControls'&&tag!=='rect'?(tag==='ellipse'?'Outline':'Symbol'):null;
  const playbackOffset=(Math.max(30,height)-30)/2;
  const element=svg(tag,{...attrs,
   ...(type==='VolumeSlider'?{transform:`translate(${Math.max(87.5,width)-250} ${Math.max(25,height)/2-15})`}:{}),
   ...(type==='PlaybackControls'?(tag==='rect'?{width:Math.max(225,width),y:playbackOffset}:{transform:`translate(0 ${playbackOffset})`}):{}),
   fill:playbackPaint?color(playbackPaint+' color'):type==='Help'?color(tag==='text'?'Symbol color':'Face color'):fill==='#ffffff'&&tag!=='text'?style.fill:fill,
   stroke:playbackPaint?color(playbackPaint+' stroke'):type==='Help'&&tag!=='text'?color('Outline color'):stroke==='#999999'?style.stroke:stroke,
   'stroke-width':stroke==='#999999'?(style['stroke-width']??template.lineWidth)*weight:weight,
   'stroke-linecap':cap,'stroke-linejoin':join});
  if(caption!==undefined)element.textContent=caption;
  group.append(element);
 }
 return group;
}
function drawMockupNavigation(template,style,data,dimensions=template){
 const {type,fields}=template;
 const {width,height}=['scroll','pages','pagination','steps','tableSteps'].includes(type)?dimensions:template;
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 const value=key=>data?.find(([name])=>name===key)?.[1]??fields.find(([name])=>name===key)?.[1];
 const color=key=>{
  const paint=value(key);
  return /^(?:#[0-9a-f]{6}|none)$/i.test(paint)?paint:fields.find(([name])=>name===key)[1];
 };
 const strokeWidth=style['stroke-width']??1;
 const blue='#008cff',gray='#666666';
 const caption=(label,x,y,attrs={})=>{
  const text=svg('text',{x,y,fill:gray,'font-size':17,'text-anchor':'middle','dominant-baseline':'central',...attrs});
  text.textContent=label;group.append(text);
 };
 group.append(svg('rect',{width,height,fill:'transparent'}));
 if(type==='crumb'){
  for(let i=0;i<4;i++){
   caption(value('Layer '+(i+1)),30+i*80,15,{'font-weight':700,fill:i===3?blue:gray});
   if(i<3)caption('>',70+i*80,15,{fill:'#aaaaaa','font-size':24,'font-weight':700});
  }
 }else if(type==='steps'||type==='tableSteps'){
  const active=Math.min(4,Math.max(1,Math.trunc(Number(value('Current step'))||3)));
  const fontSize=Math.max(1,Math.min(120,Number(value('Text size'))||17));
  const labels=mockupNavLayers.map(([key])=>value(key));
  const measure=make('canvas').getContext('2d');
  measure.font=fontSize+'px Arial';
  const sizes=labels.map(label=>20+(type==='tableSteps'?0:Math.ceil(measure.measureText(label).width)));
  const total=sizes.reduce((sum,n)=>sum+n,0);
  const w=Math.max(width,total),mid=fontSize*2,bg=style.stroke,done=style.fill;
  const activeColor=color('Active color'),halo=color('Halo color'),textColor=color('Text color');
  let start=0;
  const points=sizes.map(size=>{
   const x=(start+size/2)*w/total;start+=size;return x;
  });
  const dot=(cx,r,fill,stroke,line=strokeWidth)=>group.append(svg('circle',{cx,cy:mid,r,fill,stroke,'stroke-width':line}));
  points.forEach(cx=>dot(cx,10,bg,bg));
  group.append(svg('rect',{x:points[0],y:mid-2,width:points[3]-points[0],height:4,fill:bg,stroke:bg,'stroke-width':strokeWidth}));
  if(active>1)group.append(svg('rect',{x:points[0],y:mid-1.125,width:points[active-1]-points[0],height:2.25,fill:done}));
  points.forEach((cx,i)=>{
   if(i+1<active){dot(cx,7.5,bg,done);dot(cx,4.5,bg,done,strokeWidth/2);}
   if(i+1===active){dot(cx,10,bg,bg);dot(cx,7.5,halo,halo);dot(cx,5.25,activeColor,activeColor,strokeWidth/2);}
   const highlighted=type==='tableSteps'?i+1===active:i+1>=active;
   caption(labels[i],cx,fontSize/2,{fill:highlighted?activeColor:textColor,'font-size':fontSize});
  });
 }else if(type==='cover'){
  const panels='M36.96 14L2 2V198L36.96 186M70.96 18L36.96 2V198L70.96 182M134.92 44L70.96 2V198L134.92 156M364.8 14L399.2 2V198L364.8 186M330.84 18L364.8 2V198L330.84 182M266.88 44L330.84 2V198L266.88 156M134.92 1V199H266.88V1Z';
  group.append(svg('path',{d:panels,fill:style.fill,stroke:style.stroke,'stroke-width':strokeWidth}));
 }else if(type==='scroll'){
  const vertical=template.height>template.width;
  const w=Math.max(40,vertical?height:width);
  const surface=vertical?svg('g',{transform:`translate(0 ${height}) rotate(-90)`}):group;
  if(vertical)group.append(surface);
  const handleWidth=Math.min(60,w-40),x=20+(w-40-handleWidth)*progressValue(data,'Position',20)/100;
  const outline={stroke:style.stroke,'stroke-width':strokeWidth};
  const controls={fill:color('Control fill'),stroke:color('Control stroke'),'stroke-width':strokeWidth};
  surface.append(svg('rect',{width:w,height:20,fill:style.fill,...outline}),
   svg('path',{d:`M20 0V20M${w-20} 0V20`,...outline}),
   svg('path',{d:`M4 10L16 4V16ZM${w-4} 10L${w-16} 4V16Z`,...controls}),
   svg('rect',{x,y:3,width:handleWidth,height:14,rx:5,'data-scroll-travel':w-40-handleWidth,...controls}));
 }else if(type==='pagination'){
  const text=value('Text'),fill=color('Text color');
  const size=Math.max(1,Math.min(120,Number(value('Text size'))||17));
  const measure=make('canvas').getContext('2d');
  measure.font=size+'px Arial';
  const extent=Math.ceil(measure.measureText(text).width),y=(height+Math.trunc(size))/2;
  caption(text,width/2,height/2,{fill,'font-size':size});
  if(extent)group.append(svg('path',{d:`M${(width-extent)/2} ${y}h${extent}`,stroke:fill,'stroke-width':strokeWidth}));
 }else if(type==='pages'){
  const active=Math.min(4,Math.max(1,Math.trunc(Number(value('Current page'))||1)));
  const r=Math.min(height/2,width*.05);
  [r,width*.35,width*.65,width-r].forEach((cx,i)=>group.append(svg('circle',{cx,cy:height/2,r,fill:i+1===active?style.stroke:style.fill})));
 }else if(type==='map'){
  const outline={fill:style.fill,stroke:style.stroke,'stroke-width':strokeWidth};
  group.append(svg('ellipse',{cx:30,cy:30,rx:30,ry:30,...outline}),
   svg('path',{d:'M21 58.4V95A4.98 5 0 0 0 25.8 100H33.6A4.98 5 0 0 0 39 95V58.4',...outline}));
  const controls={fill:color('Control fill'),stroke:color('Control stroke'),'stroke-width':strokeWidth};
  for(const cy of [71,91])group.append(svg('ellipse',{cx:30,cy,rx:6,ry:6,...controls}));
  const arrows='M10.836 34L8.142 36.6L1.368 30L8.142 23.4L10.836 26L6.852 30Z M25.98 10.8L23.286 8L29.964 1.2L36.738 8L33.948 10.8L29.964 6.8Z M49.188 26.2L52.08 23.3L58.656 30L52.08 36.7L49.188 34.1L53.178 30Z M33.846 49.3L36.738 52.2L29.964 58.8L23.286 52.1L26.178 49.3L29.964 53.3Z M19.998 32V28L24.978 30Z M27.972 20H31.956L29.964 25Z M39.924 28V32L34.944 30Z M31.956 40H27.972L29.964 35Z';
  group.append(svg('path',{d:arrows,...controls}),
   svg('path',{d:'M30 67V75M25.8 71H34.2M25.8 91H34.2',stroke:color('Symbol stroke'),'stroke-width':2}));
 }else if(type.startsWith('wheel')){
  const [w,h,items]=mockupNavigationWheels[Number(type.at(-1))-1];
  const surface=svg('svg',{width,height,viewBox:`0 0 ${w} ${h}`});
  for(const [tag,attrs] of items)surface.append(svg(tag,attrs));
  group.append(surface);
 }
 return group;
}
function mockupCalloutDirection(template,data){
 const direction=data?.find(([name])=>name==='Direction')?.[1]?.trim().toUpperCase();
 return ['NW','NE','SW','SE'].includes(direction)?direction:template.type;
}
function drawMockupText(template,style,data,dimensions=template){
 const {type,fields}=template;
 const {width:w,height:h}=dimensions;
 const group=svg('g',{transform:`scale(${160/w} ${64/h})`,opacity:style.opacity??1});
 const path=(d,fill='none',stroke=style.stroke)=>group.append(svg('path',{d,fill,stroke,'stroke-width':style['stroke-width']??1}));
 const value=key=>data?.find(([name])=>name===key)?.[1]??fields.find(([name])=>name===key)?.[1];
 group.append(svg('rect',{width:w,height:h,fill:'transparent'}));
 if(template.name==='Callout'){
  const direction=mockupCalloutDirection(template,data);
  const left=direction.endsWith('W'),top=direction.startsWith('N'),start=left?0:w,ledge=left?70:w-70,y=top?25.5:h;
  const box=value('Style').trim().toLowerCase();
  if(box==='rectangle'||box==='rounded rectangle'){
   group.append(svg('rect',{x:left?0:w-70,y:top?0:h-25.5,width:70,height:25.5,rx:box==='rectangle'?0:6.375,
    fill:style.fill,stroke:style.stroke,'stroke-width':style['stroke-width']??1}));
   path(`M${left?35:w-35} ${top?25.5:h-25.5}L${w-start} ${top?h:0}`);
  }else path(`M${start} ${y}H${ledge}L${w-start} ${top?h:0}`);
 }else if(type==='note'){
  path(`M${.03*w} ${.07*h}L${.89*w} ${.06*h}A${2.81*w} ${2.92*h} 1 0 0 ${.99*w} ${.98*h}L${.09*w} ${.99*h}A${2.81*w} ${2.92*h} 1 0 1 ${.03*w} ${.07*h}Z`,style.fill,'none');
  path(`M${.28*w} 0H${.59*w}L${.6*w} ${.12*h}L${.28*w} ${.13*h}Z`,style.stroke,'none');
 }else if(['bar','box','captcha'].includes(type)){
  group.append(svg('rect',{width:w,height:h,fill:style.fill,stroke:style.stroke,'stroke-width':style['stroke-width']??1}));
  if(type==='captcha'){
   const paint=value('Pattern color');
   path(`M0 0H${.35*w}L${.55*w} ${.85*h}L${.4*w} ${.75*h}ZM${.7*w} ${.1*h}L${.95*w} ${.23*h}L${w} ${.4*h}V${h}H${.8*w}Z`,
    /^#[0-9a-f]{6}$/i.test(paint)?paint:'#88aaff','none');
  }
  if(type==='bar'){
   const buttonWidth=w/4;
   const active=Math.min(4,Math.max(1,Math.trunc(Number(value('Selected button'))||1)));
   for(let i=0;i<4;i++){
    const x=i*buttonWidth,selected=i+1===active;
    group.append(svg('rect',{x,width:buttonWidth,height:h,fill:selected?'#008cff':style.fill,stroke:selected?'#008cff':style.stroke}));
    const label=svg('text',{x:x+buttonWidth/2,y:h/2,fill:selected?'#ffffff':'#0000ff','font-size':17,'text-anchor':'middle','dominant-baseline':'central'});
    label.textContent=value('Button '+(i+1));group.append(label);
   }
  }
 }
 return group;
}
function drawSalesforcePart(part,style,width,height){
 const surface=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 const paint={fill:style.fill,stroke:style.stroke,'stroke-width':style['stroke-width']??1};
 if(part.type==='ellipse')surface.append(svg('ellipse',{cx:width/2,cy:height/2,rx:width/2,ry:height/2,...paint}));
 else if(part.type==='delay'){
  const radius=Math.min(width,height/2);
  surface.append(svg('path',{d:`M0 0H${width-radius}A${radius} ${height/2} 0 0 1 ${width-radius} ${height}H0Z`,...paint}));
 }else if(part.type==='partialRectangle')surface.append(svg('path',{d:`M0 ${height}H${width}`,...paint,fill:'none'}));
 else surface.append(svg('rect',{width,height,rx:part.rounded?Math.min(10,width/2,height/2):0,...paint,fill:paint.fill==='none'?'transparent':paint.fill}));
 return surface;
}
function salesforceComponentFields(template){
 return template.parts.flatMap((part,index)=>part.values.map((text,line)=>[
  part.values.length===2?(line===0?'Title':'Description'):'Label '+index,text,
 ]));
}
function drawSalesforceComponent(template,style,data){
 const {width,height,parts}=template;
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 const fields=new Map(data??salesforceComponentFields(template));
 for(const [index,part] of parts.entries()){
  const {x,y,w,h,type,align,verticalAlign,fontSize,bold,rounded,left,values}=part;
  const fill=index?part.fill:style.fill,stroke=index?part.stroke:style.stroke;
  if(type==='ellipse')group.append(svg('ellipse',{cx:x+w/2,cy:y+h/2,rx:w/2,ry:h/2,fill,stroke}));
  else if(type==='delay'){
   group.append(svg('path',{d:`M${x} ${y}H${x+w-h/2}A${h/2} ${h/2} 0 0 1 ${x+w-h/2} ${y+h}H${x}Z`,fill,stroke}));
  }else if(type==='partialRectangle'){
   group.append(svg('path',{d:`M${x} ${y+h}h${w}`,fill:'none',stroke}));
  }else if(fill!=='none'||stroke!=='none'){
   group.append(svg('rect',{x,y,width:w,height:h,rx:rounded?Math.min(10,h/5):0,fill,stroke}));
  }
  for(const [line,source] of values.entries()){
   const key=values.length===2?(line===0?'Title':'Description'):'Label '+index;
   const text=fields.get(key)??source;
   const size=values.length===2?(line===0?14:9):fontSize;
   const tx=align==='left'?x+left+2:align==='right'?x+w-2:x+w/2;
   const lines=wrapLabel(text,Math.max(4,Math.floor((w-left-4)/(size*.55)))).slice(0,Math.max(1,Math.floor(h/(size*1.2))));
   const ty=values.length===2?y+12+line*24:verticalAlign==='top'?y+size:y+h/2-(lines.length-1)*size*.6;
   const label=svg('text',{x:tx,y:ty,fill:'#333333','font-size':size,'font-weight':bold?700:400,
    'text-anchor':align==='left'?'start':align==='right'?'end':'middle','dominant-baseline':'central'});
   lines.forEach((value,i)=>{
    const span=svg('tspan',{x:tx,dy:i?size*1.2:0});span.textContent=value;label.append(span);
   });
   group.append(label);
  }
 }
 return group;
}
function drawAlibabaCloudStencil(icon,style){
 const group=svg('g',{opacity:style.opacity??1});
 group.append(svg('rect',{width:160,height:64,fill:'transparent'}));
 const drawing=svg('svg',{width:160,height:64,viewBox:`0 0 ${icon.viewWidth} ${icon.viewHeight}`,preserveAspectRatio:'none'});
 drawing.append(svg('path',{d:icon.path,fill:style.fill,stroke:style.stroke,'stroke-width':style['stroke-width']??1}));
 group.append(drawing);
 return group;
}
let vendorGradientSequence=0;
function drawVendorIcon(icon,style,data){
 const group=svg('g',{opacity:style.opacity??1});
 group.append(svg('rect',{width:160,height:64,fill:'transparent'}));
 const surface=svg('svg',{width:160,height:64,viewBox:`0 0 ${icon.viewWidth} ${icon.viewHeight}`,preserveAspectRatio:'none'});
 const defaults=new Map(icon.fields),edits=new Map(data);
 const paint=value=>{
  if(!defaults.has(value))return value;
  const edited=edits.get(value);
  return /^(?:#[0-9a-f]{6}|none)$/i.test(edited)?edited:defaults.get(value);
 };
 let gradientFill;
 if(icon.gradient){
  const [from,to,direction]=icon.gradient;
  const [x1,y1,x2,y2]={north:[0,1,0,0],south:[0,0,0,1],east:[0,0,1,0],west:[1,0,0,0]}[direction];
  const id='vendor-gradient-'+(++vendorGradientSequence);
  const defs=svg('defs',{}),gradient=svg('linearGradient',{id,x1,y1,x2,y2});
  for(const [offset,key] of [[0,from],[1,to]]){
   const value=paint(key);
   gradient.append(svg('stop',{offset,'stop-color':value==='none'?'#000000':value,'stop-opacity':value==='none'?0:1}));
  }
  defs.append(gradient);group.append(defs);gradientFill=`url(#${id})`;
 }
 for(const [tag,attrs,text] of icon.artwork){
  const element=svg(tag,{...attrs,fill:icon.gradient&&attrs.fill===icon.gradient[0]?gradientFill:paint(attrs.fill),stroke:paint(attrs.stroke)});
  if(text!==undefined)element.textContent=text;
  surface.append(element);
 }
 group.append(surface);
 return group;
}
function drawAws17SpotFleet(style){
 const group=svg('g',{opacity:style.opacity??1});
 group.append(svg('rect',{width:160,height:64,fill:'transparent'}),
  svg('rect',{y:64*30/230,width:160,height:64*200/230,rx:16,ry:64*20/230,fill:style.fill,
   stroke:style.stroke,'stroke-width':style['stroke-width']??1,'stroke-dasharray':style['stroke-dasharray']??'8 5'}));
 return group;
}
function drawAws17Group(frame,style){
 const top=64*frame.top/frame.height,arc=Math.min(frame.width,frame.height-frame.top)/10;
 const group=svg('g',{opacity:style.opacity??1});
 group.append(svg('rect',{width:160,height:64,fill:'transparent'}),
  svg('rect',{y:top,width:160,height:64-top,rx:160*arc/frame.width,ry:64*arc/frame.height,fill:style.fill,
   stroke:style.stroke,'stroke-width':style['stroke-width']??frame.lineWidth,
   'stroke-dasharray':style['stroke-dasharray']==='8 5'?frame.dash:style['stroke-dasharray']??frame.dash}));
 return group;
}
let aws18MarkerSequence=0;
function styleAws18Arrow(attributes,arrow,parent){
 const color=attributes.stroke,weight=Number(attributes['stroke-width']??1),size=6+weight;
 for(const side of ['start','end']){
  const type=arrow[side];if(!type)continue;
  const id='aws18-arrow-'+(++aws18MarkerSequence),spread=size/(type==='openThin'?3:2);
  const defs=svg('defs',{}),marker=svg('marker',{id,viewBox:'-12 -10 16 20',markerWidth:16,markerHeight:20,
   markerUnits:'userSpaceOnUse',orient:'auto-start-reverse',refX:0,refY:0});
  marker.append(svg('path',{d:`M${-size} ${-spread}L0 0L${-size} ${spread}${type==='block'?'Z':''}`,
   fill:type==='block'?color:'none',stroke:color,'stroke-width':weight}));
  defs.append(marker);parent.append(defs);attributes['marker-'+side]=`url(#${id})`;
 }
}
function drawAws18Arrow(arrow,style,width=100,height=12){
 const group=svg('g',{transform:`scale(${160/width} ${64/height})`,opacity:style.opacity??1});
 const attributes={d:`M0 ${height/2}H${width}`,fill:'none',stroke:style.stroke,'stroke-width':style['stroke-width']??1};
 styleAws18Arrow(attributes,arrow,group);
 group.append(svg('rect',{width,height,fill:'transparent'}),svg('path',attributes));
 return group;
}
function geometry(kind,style,chamfer,data,dimensions){
 const zone=gcpZoneCells.get(kind);
 if(zone){
  if(zone.style.image)return svg('image',{width:160,height:64,href:zone.style.image,preserveAspectRatio:'none'});
  if(zone.style.shape==='mxgraph.gcp2.doubleRect'){
   const dx=8*160/(dimensions?.width??zone.width),dy=8*64/(dimensions?.height??zone.height);
   const group=svg('g',{style:'filter:drop-shadow(2px 3px 1px #0003)'});
   for(const [x,y] of [[dx,dy],[0,0]])group.append(svg('rect',{x,y,width:160-dx,height:64-dy,rx:dx/8,ry:dy/8,...style}));
   return group;
  }
  const iconId=zone.style.shape?.split('.').at(-1);
  const icon=gcpServiceCardIcons[iconId]??gcpUserDeviceCardIcons[iconId]??gcpExpandedProductCardIcons[iconId]??gcpProductCardIcons[iconId];
  if(icon){
   const width=dimensions?.width??zone.width,height=dimensions?.height??zone.height;
   const fit=Math.min(width/icon.width,height/icon.height);
   const sx=icon.fixed?fit:width/icon.width,sy=icon.fixed?fit:height/icon.height;
   const transform='translate('+((width-icon.width*sx)/2*160/width)+' '+((height-icon.height*sy)/2*64/height)+') scale('+(sx*160/width)+' '+(sy*64/height)+')';
   const group=svg('g',{transform});
   for(const [tag,attrs] of icon.artwork)group.append(svg(tag,{...attrs,fill:attrs.fill==='fillColor'?style.fill:attrs.fill}));
   return group;
  }
  if(zone.style.shape==='mxgraph.gcp2.google_cloud_platform'){
   const group=svg('g',{transform:'scale('+160/gcpZoneLogo.width+' '+64/gcpZoneLogo.height+')'});
   for(const [tag,attrs] of gcpZoneLogo.paths)group.append(svg(tag,attrs));
   return group;
  }
  if(zone.style.shape==='ellipse')return svg('ellipse',{cx:80,cy:32,rx:80,ry:32,...style});
  const radius=zone.style.absoluteArcSize==='1'?Number(zone.style.arcSize??0)/2:Math.min(dimensions?.width??zone.width,dimensions?.height??zone.height)*Number(zone.style.arcSize??0)/100;
  return svg('rect',{width:160,height:64,rx:160*radius/(dimensions?.width??zone.width),ry:64*radius/(dimensions?.height??zone.height),
   ...style,...(zone.style.shadow==='1'?{style:'filter:drop-shadow(2px 3px 1px #0003)'}:{})});
 }
 const aws18Arrow=aws18Arrows.get(kind);
 if(aws18Arrow)return drawAws18Arrow(aws18Arrow,style,dimensions?.width,dimensions?.height);
 const aws17Group=aws17GroupFrames.get(kind);
 if(aws17Group)return drawAws17Group(aws17Group,style);
 if(kind===aws17SpotFleet)return drawAws17SpotFleet(style);
 const salesforcePart=salesforceNativeParts.get(kind);
 if(salesforcePart)return drawSalesforcePart(salesforcePart,style,dimensions?.width??salesforcePart.w,dimensions?.height??salesforcePart.h);
 if(kind===mockupBreadcrumbFrame||kind===mockupBreadcrumbLabel)return svg('rect',{width:160,height:64,fill:'transparent'});
 if(kind==='Mockup Misc: Status Indicator')return svg('path',{...style,d:'M0 32H160',fill:'none'});
 if(kind==='Mockup Misc: Status Field')return svg('rect',{...style,width:160,height:64,rx:800/(dimensions?.width??160),ry:320/(dimensions?.height??64)});
 if(mockupMiscFrames.has(kind))return svg('rect',{...style,width:160,height:64});
 if(sapNumbers.has(kind))return svg('ellipse',{cx:80,cy:32,rx:80,ry:32,...style});
 if(sapAreaShapes.has(kind)){
  const {width:sourceWidth=160,height:sourceHeight=160,radius=12}=sapAreaShapes.get(kind);
  const {width,height}=dimensions??{width:sourceWidth,height:sourceHeight};
  return svg('rect',{width:160,height:64,rx:160*radius/width,ry:64*radius/height,...style});
 }
 const biggerRadius=sapComponentsBiggerRadius.get(kind);
 if(biggerRadius){
  const {width,height}=dimensions??{width:630,height:440};
  return svg('rect',{width:160,height:64,rx:160*biggerRadius/width,ry:64*biggerRadius/height,...style});
 }
 if(sapComponentsFrameKinds.has(kind)){
  const {width,height}=dimensions??{width:390,height:440};
  return svg('rect',{width:160,height:64,rx:1920/width,ry:768/height,...style});
 }
 if(kind===sapComponentsBtp){
  const {width,height}=dimensions??{width:290,height:250};
  return svg('rect',{width:160,height:64,rx:2560/width,ry:1024/height,...style});
 }
 if(sapComponentsSolutionBoxes.has(kind)){
  const {width,height}=dimensions??{width:200,height:70};
  return svg('rect',{width:160,height:64,rx:1600/width,ry:640/height,...style});
 }
 if(kind===sapComponentsLegend)return svg('rect',{width:160,height:64,...style});
 if(kind===sapComponentsClientFrame){
  const {width,height}=dimensions??{width:170,height:140},radius=Math.min(width,height)*.025;
  return svg('rect',{width:160,height:64,rx:160*radius/width,ry:64*radius/height,...style});
 }

 const shape=aliases[kind]||kind;
 const alibabaCloud=alibabaCloudStencils.get(shape);
 if(alibabaCloud)return drawAlibabaCloudStencil(alibabaCloud,style);
 const vendorIcon=salesforceIcons.get(shape)??aws17Stencils.get(shape)??networkVectorStencils.get(shape);
 if(vendorIcon)return drawVendorIcon(vendorIcon,style,data);
 const salesforce=salesforceComponents.get(shape);
 if(salesforce)return drawSalesforceComponent(salesforce,style,data);
 const mockText=mockupText.get(shape);
 if(mockText)return drawMockupText(mockText,style,data,dimensions);
 const navigation=mockupNavigation.get(shape);
 if(navigation)return drawMockupNavigation(navigation,style,data,dimensions);
 const misc=mockupMisc.get(shape);
 if(misc)return drawMockupMisc(misc,style,data,dimensions);
 const markup=mockupMarkup.get(shape);
 if(markup)return drawMockupMarkup(markup,style,dimensions);
 const graphic=mockupGraphics.get(shape);
 if(graphic)return drawMockupGraphic(graphic,style,data);
 const form=mockupForms.get(shape);
 if(form)return drawMockupForm(form,style,data);
 const mockupContainer=mockupContainers.get(shape);
 if(mockupContainer)return drawMockupContainer(mockupContainer,style,data);
 const mockup=mockupButtons.get(shape);
 if(mockup)return drawMockupButton(mockup,style,data);
 const sitemap=sitemapStencils.get(shape);
 if(sitemap)return drawSitemap(sitemap,style);
 const kubernetes=kubernetesStencils.get(shape);
 if(kubernetes)return drawKubernetes(kubernetes,style,data);
 const screenControl=ios6ScreenControls.get(shape);
 if(screenControl)return drawIos6ScreenControl(screenControl,style,data);

 const ios6Form=ios6Forms.get(shape);
 if(ios6Form){
  if(shape==='iOS6: On-off button'){
   const off=(new Map(data).get('State')??'ON').trim().toLowerCase()==='off';
   return drawIos6Artwork(off?{...ios6Form,artwork:ios6FormArtwork[2],captions:[['State','OFF',28.75,'middle']]}:ios6Form,style,[['State',off?'OFF':'ON']]);
  }
  return drawIos6Artwork(ios6Form,style,data);
 }
 const iosArtwork=iosIcons.get(shape)||iosDevices.get(shape)||iosMiscStencils.get(shape);
 if(iosArtwork)return drawIosArtwork(iosArtwork,style);
 const ios6Artwork=ios6Devices.get(shape)||ios6Backgrounds.get(shape)||ios6AppBars.get(shape)||ios6TopBars.get(shape)||ios6Navigation.get(shape)||ios6LegacyIcons.get(shape)||ios6Locations.get(shape)||ios6CaptionedArtwork.get(shape);
 if(ios6Artwork)return drawIos6Artwork(ios6Artwork,style,data);
 const ios6ButtonBar=ios6ButtonBars.get(shape);
 if(ios6ButtonBar)return drawIos6ButtonBar(ios6ButtonBar,style,data);
 if(shape==='iOS6: Button group, horizontal')return drawIos6ButtonBar(ios6HorizontalGroup,style,data);
 const ios6Pin=ios6Pins.get(shape);
 if(ios6Pin)return drawIos6Pin(ios6Pin,style);
 const ios6MediaShape=ios6Media.get(shape);
 if(ios6MediaShape)return drawIos6Media(ios6MediaShape,style,data);
 const ios6ProgressShape=ios6Progress.get(shape);
 if(ios6ProgressShape)return drawIos6Progress(ios6ProgressShape,style,data);
 const ios6Selection=ios6Selections.get(shape);
 if(ios6Selection)return drawIos6Selection(ios6Selection,style,data);
 const ios6Dialog=ios6Dialogs.get(shape);
 if(ios6Dialog)return drawIos6Dialog(ios6Dialog,style,data);
 const iosControl=iosControls.get(shape);
 if(iosControl)return drawIosControl(iosControl,style,data);
 const iosUtility=iosUtilityControls.get(shape);
 if(iosUtility)return drawIosUtilityControl(iosUtility,style,data);
 const iosAppBar=iosAppBars.get(shape);
 if(iosAppBar)return drawIosAppBar(iosAppBar,style,data);
 const iosSegmentedBar=iosSegmentedBars.get(shape);
 if(iosSegmentedBar)return drawIosSegmentedBar(iosSegmentedBar,style,data);
 const iosSearchPanel=iosSearchPanels.get(shape);
 if(iosSearchPanel)return drawIosSearchPanel(iosSearchPanel,style,data);
 const iosMessagePanel=iosMessagePanels.get(shape);
 if(iosMessagePanel)return drawIosMessagePanel(iosMessagePanel,style,data);
 const iosKeyboard=iosKeyboards.get(shape)||ios6Keyboards.get(shape);
 if(iosKeyboard)return drawIosKeyboard(iosKeyboard,style);
 const entity=entityRelationShapes.get(shape);
 if(entity){
  if(entity.name==='List Item 3')return svg('path',{d:'M0 32H160',...style,fill:'none'});
  const outline=geometry(entity.base,entity.name==='Derived Attribute'?{...style,'stroke-dasharray':'7 5'}:style);
  if(entity.name!=='Associative Entity'&&entity.name!=='Identifying Relationship')return outline;
  const group=svg('g',{});
  group.append(outline,svg('path',{...style,d:entity.name==='Associative Entity'?'M2 32L80 2L158 32L80 62Z':'M12 32L80 7L148 32L80 57Z',fill:'none'}));
  return group;
 }
 const dfd=dataFlowShapes.get(shape);
 if(dfd){
  const outlineStyle=dfd.name==='Stop State'?{...style,'stroke-width':5}:style;
  if(dfd.base)return geometry(dfd.base,outlineStyle);
  const outline=svg('path',{d:dfd.path,...outlineStyle,fill:dfd.name.startsWith('Data Store')?'none':outlineStyle.fill});
  if(dfd.name!=='External Entity'&&dfd.name!=='Data Store with ID')return outline;
  const group=svg('g',{});group.append(outline);
  const label=svg('text',{x:dfd.name==='External Entity'?36:15,y:dfd.name==='External Entity'?28:37,'text-anchor':'middle',fill:style.stroke,'font-size':12});
  label.textContent=new Map(data).get('ID')??(dfd.name==='External Entity'?'Id':'');
  group.append(label);return group;
 }
 const bootstrapExtra=bootstrapExtras.get(shape);
 if(bootstrapExtra)return drawBootstrapExtra(bootstrapExtra,style,data);
 const composite=diagramComposites.get(shape);
 if(composite)return drawDiagramComposite(composite,style,data);
 const atlassianApp=atlassianVectorTemplates.get(shape);
 if(atlassianApp?.vector)return drawAtlassianTemplate(atlassianApp,style);
 if(shape===issueShape){
  const fields=new Map(data||defaultIssueData);
  const width=dimensions?.width??200,height=dimensions?.height??50;
  const group=svg('g',{class:'atlassian-issue',opacity:style.opacity??1,transform:'scale('+160/width+' '+64/height+')'});
  group.append(svg('rect',{width,height,fill:style.fill,stroke:style.stroke,'stroke-width':style['stroke-width']??1}));
  const key=value=>String(value??'').toLowerCase().replace(/[^a-z]/g,'');
  const icon=(name,x,y,w,h)=>{
   if(!Object.hasOwn(atlassianIssueIcons,name))return;
   const [naturalWidth,naturalHeight,fill,d]=atlassianIssueIcons[name];
   group.append(svg('path',{d,fill,transform:'translate('+x+' '+y+') scale('+w/naturalWidth+' '+h/naturalHeight+')'}));
  };
  const priority=key(fields.get('Priority'));
  icon(key(fields.get('Type')),5,5,10,10);
  if(priority==='critical')icon(priority,86,3,8,14);
  else icon(priority,85,5,10,10);
  const text=(value,x,y,fill,anchor='start')=>{
   const label=svg('text',{x,y,'text-anchor':anchor,fill,'font-size':12,'font-family':'Arial','dominant-baseline':'central'});
   label.textContent=value;group.append(label);
  };
  text(fields.get('ID')??'',22,10,'#172b4d');
  const status=fields.get('Status')??'';
  const statusKey=key(status);
  const known=Object.hasOwn(atlassianIssueStatuses,statusKey);
  const [caption,size]=known?atlassianIssueStatuses[statusKey]:[status,status.length*6.5];
  if(caption){
   group.append(svg('rect',{x:width-size-5,y:5,width:size,height:20,fill:'#fffffd'}));
   text(caption,known?width-size/2-5:width-7,15,'#4e6b89',known?'middle':'end');
  }
  return group;
 }
 const atlassian=diagramPrimitive(shape);
 if(atlassian){
  if(isAtlassianAvatar(shape)||isAtlassianBadge(shape)){
   const width=dimensions?.width??atlassian.width,height=dimensions?.height??atlassian.height;
   const group=svg('g',{class:isAtlassianBadge(shape)?'atlassian-badge':'atlassian-avatar',opacity:style.opacity??1,transform:'scale('+160/width+' '+64/height+')'});
   const paint={...style,opacity:1};
   group.append(atlassian.ellipse
    ?svg('ellipse',{cx:width/2,cy:height/2,rx:width/2,ry:height/2,...paint})
    :svg('rect',{width,height,rx:Math.min(width,height)*(isAtlassianBadge(shape)?.5:.05),...paint}));
   if(atlassian.badge){
    group.append(svg('circle',{cx:width-5,cy:height-5,r:5,fill:atlassian.badge,stroke:'#ffffff','stroke-width':2}));
    if(atlassian.symbol)group.append(svg('path',{d:atlassian.symbol,fill:'#ffffff',transform:'translate('+(width-10)+' '+(height-10)+') scale(.1)'}));
   }
   return group;
  }
  if(atlassian.banner){
   const width=dimensions?.width??atlassian.width,height=dimensions?.height??atlassian.height;
   const group=svg('g',{class:'atlassian-banner',opacity:style.opacity??1,transform:'scale('+160/width+' '+64/height+')'});
   group.append(svg('rect',{width,height,...style,opacity:1}));
   group.append(svg('path',{d:atlassianAlertPath,fill:atlassian.color,'fill-rule':'evenodd',transform:'translate('+width*.15+' '+(height/2-10)+') scale('+20/100.19+' '+20/85.37+')'}));
   return group;
  }
  if(atlassian.ellipse)return svg('ellipse',{cx:80,cy:32,rx:78,ry:30,...style});
  if(atlassianStandaloneButtons.has(shape)||shape===atlassianCheckboxOff){
   const width=dimensions?.width??atlassian.width,height=dimensions?.height??atlassian.height;
   return svg('rect',{class:shape===atlassianCheckboxOff?'atlassian-checkbox-off':'atlassian-standalone-button',width,height,rx:atlassian.rounded?Math.min(width,height)*.15:0,...style,'pointer-events':'all',transform:'scale('+160/width+' '+64/height+')'});
  }
  if(isAtlassianLozenge(shape)||isAtlassianTag(shape)){
   const width=dimensions?.width??atlassian.width,height=dimensions?.height??atlassian.height;
   return svg('rect',{width,height,rx:Math.min(width,height)*(isAtlassianTag(shape)?.1:.15),...style,transform:'scale('+160/width+' '+64/height+')'});
  }
  const rx=atlassian.radius?Math.min(79,160*atlassian.radius/atlassian.width):atlassian.rounded?5:0;
  const ry=atlassian.radius?Math.min(31,64*atlassian.radius/atlassian.height):rx;
  return svg('rect',{x:1,y:1,width:158,height:62,rx,ry,...style});
 }
 const androidFinal=androidFinalShapes.get(shape);
 if(androidFinal)return drawAndroidFinalShape(androidFinal,style,dimensions);
 const spinner=androidSpinners.get(shape);
 if(spinner){
  const width=dimensions?.width??spinner.width,height=dimensions?.height??spinner.height;
  const group=svg('g',{class:'android-spinner-control',opacity:style.opacity??1,transform:'scale('+160/width+' '+64/height+')'});
  const composite=Boolean(spinner.fill);
  group.append(svg('rect',{width,height,rx:composite?Math.min(width,height)*.15:0,fill:composite?style.fill:'transparent',stroke:composite?style.stroke:'none','stroke-width':style['stroke-width']}));
  const left=composite?3*width/117:0,right=composite?113*width/117:width;
  const bottom=composite?24*height/28:height;
  const size=Math.min((right-left)/10,composite?20*height/28:height);
  const mark=composite?spinner.mark:style.stroke;
  group.append(svg('path',{d:'M'+left+' '+bottom+'H'+right,stroke:mark,'stroke-width':1}),
   svg('path',{d:'M'+(right-size)+' '+bottom+'L'+right+' '+(bottom-size)+'V'+bottom+'Z',fill:mark,stroke:mark,'stroke-width':1}));
  return group;
 }
 if(androidSectionHeaders.has(shape)){
  const header=androidSectionHeaders.get(shape);
  const width=dimensions?.width??header.width,height=dimensions?.height??header.height;
  return svg('rect',{width,height,...style,transform:'scale('+160/width+' '+64/height+')'});
 }
 if(shape==='Android: Quick Contact'){
  const art=svg('g',{class:'android-quick-contact',opacity:style.opacity??1,transform:'scale('+160/150+' '+64/166.25+')'});
  const path=(d,fill,stroke='none',opacity=1)=>svg('path',{d,fill,stroke,opacity});
  art.append(
   svg('rect',{width:150,height:166.25,fill:'#ffffff'}),
   svg('rect',{width:150,height:85,fill:'#f5f5f5'}),
   path('M103 0A45 45 0 1 1 47 0Z','#ffffff'),
   path('M0 105H25V108H150V166H0Z','#33b5e5'),
   svg('rect',{x:1,y:109.5,width:148,height:55,fill:'#f5f5f5'}),
   path('M1 137H149','none','#cccccc'),
   path('M45 55H105A35 35 0 0 1 45 55Z','#f5f5f5'),
   svg('rect',{y:65,width:150,height:20,fill:'#000000',opacity:.5}),
   path('M126.68 79.5A5.44 5.44 0 0 1 130.24 75.22A4.99 4.99 0 0 0 134.51 75.22A6.42 6.42 0 0 1 138.08 79.5Z','#ffffff'),
   svg('ellipse',{cx:132.375,cy:70.95,rx:4.135,ry:4.13,fill:'#ffffff'}),
   path('M129.5 72H135.5A3.5 3.5 0 0 1 129.5 72Z','#666666','none',.8)
  );
  for(const y of [0,28]){
   const row=svg('g',{transform:'translate(0 '+y+')'});
   row.append(path('M120 115V132','none','#cccccc'),path('M128 118H145L142 120V127H128Z','#666666'),path('M130 121H136M130 124H139','none','#f5f5f5'));
   art.append(row);
  }
  return art;
 }
 if(shape==='Android: Scrollbars'){
  const width=dimensions?.width??56,height=dimensions?.height??56;
  const group=svg('g',{class:'android-scrollbars',opacity:style.opacity??1,transform:'scale('+160/width+' '+64/height+')'});
  group.append(svg('rect',{width,height,fill:'transparent'}));
  const paint={fill:style.fill,stroke:style.stroke,'stroke-width':style['stroke-width']};
  group.append(svg('rect',{x:width-5,width:5,height:Math.max(0,height-7),...paint}),
   svg('rect',{y:height-5,width:Math.max(0,width-7),height:5,...paint}));
  return group;
 }
 if(shape==='Android: Scrollable Tab')return svg('rect',{class:'android-scrollable-tab',width:160,height:64,...style});
 const quickscroll=androidQuickscroll.get(shape);
 if(quickscroll){
  const wide=quickscroll.width===58;
  const width=dimensions?.width??quickscroll.width,height=dimensions?.height??quickscroll.height;
  const inset=wide?20:10;
  const y=Math.min(height-inset,Math.max(inset,height*progressValue(data,'Position',50)/100));
  const x=wide?width-3:width/2;
  const group=svg('g',{class:'android-quickscroll',opacity:style.opacity??1,transform:'scale('+160/width+' '+64/height+')'});
  const lineWidth=style['stroke-width']??1;
  group.append(
   svg('rect',{width,height,fill:'transparent'}),
   svg('path',{d:'M'+x+' 0V'+height,stroke:'#cccccc','stroke-width':lineWidth}),
   svg('rect',{x:x-3,y:y-10,width:6,height:20,rx:1,fill:style.fill,stroke:style.stroke,'stroke-width':lineWidth})
  );
  if(wide){
   const base=width-18;
   const label=svg('text',{x:base/2,y,fill:'#000000','font-family':'Arial','font-size':12,'text-anchor':'middle','dominant-baseline':'central'});
   label.textContent='Aa';
   group.append(svg('rect',{y:y-20,width:Math.max(0,base),height:40,fill:'#cccccc'}),
    svg('path',{d:'M'+base+' '+(y-20)+'L'+(width-6)+' '+y+'L'+base+' '+(y+20)+'Z',fill:'#666666'}),label);
  }
  return group;
 }
 const progress=androidProgress.get(shape);
 if(progress){
  const width=dimensions?.width??progress.width,height=dimensions?.height??progress.height;
  const group=svg('g',{class:'android-progress-control',opacity:style.opacity??1,transform:'scale('+160/width+' '+64/height+')'});
  group.append(svg('rect',{width,height,fill:'transparent'}));
  const y=height/2;
  const position=value=>width*value/100;
  const x=position(progressValue(data,'Progress',progress.percent));
  const lineWidth=style['stroke-width']??1;
  const track=(end,stroke,opacity=1)=>svg('path',{d:'M0 '+y+'H'+end,fill:'none',stroke,'stroke-width':lineWidth,opacity});
  group.append(track(width,'#444444'));
  if(progress.buffer!==undefined){
   const buffered=Math.max(x,position(progressValue(data,'Buffered',progress.buffer)));
   group.append(track(buffered,style.stroke),track(buffered,'#000000',.2),track(x,style.stroke));
  }else{
   const radius=Math.min(height,width*.1)/2;
   const disabled=progress.thumb==='disabled',pressed=progress.thumb==='pressed';
   group.append(svg('circle',{cx:x,cy:y,r:radius,fill:disabled?'#666666':style.fill,opacity:progress.thumb==='focused'?.75:.5,stroke:pressed?style.fill:'none','stroke-width':lineWidth}));
   if(!disabled)group.append(track(x,style.fill));
   group.append(svg('circle',{cx:x,cy:y,r:radius/4,fill:style.fill}));
  }
  return group;
 }
 if(androidWidgets.has(shape)){
  const widget=androidWidgets.get(shape);
  const width=dimensions?.width??widget.width,height=dimensions?.height??widget.height;
  const group=svg('g',{class:'android-widget',opacity:style.opacity??1});
  group.append(svg('rect',{width:160,height:64,fill:'transparent'}));
  if(shape==='Android: Indeterminate Progress Bar'){
   group.append(svg('path',{d:'M0 '+height/2+'H'+width*25/149+'M'+width*30/149+' '+height/2+'H'+width*95/149+'M'+width*100/149+' '+height/2+'H'+width,fill:'none',stroke:style.stroke??'#33b5e5','stroke-width':style['stroke-width']??1,transform:'scale('+160/width+' '+64/height+')'}));
  }else if(shape==='Android: Indeterminate Spinner'){
   const defs=svg('defs',{});group.append(defs);
   const layer=svg('g',{transform:'scale(1.6 .64)'});group.append(layer);
   for(const [color,d] of [['#aaaaaa','M50 10A40 40 0 0 0 50 90V100A50 50 0 0 1 50 0Z'],['#ffffff','M50 10A40 40 0 0 1 50 90V100A50 50 0 0 0 50 0Z']]){
    const id='android-spinner-'+(++keyboardGradientSequence);
    const gradient=svg('linearGradient',{id,gradientUnits:'userSpaceOnUse',x1:0,y1:0,x2:0,y2:50});
    gradient.append(svg('stop',{offset:0,'stop-color':color}),svg('stop',{offset:1,'stop-color':'#dddddd'}));
    defs.append(gradient);layer.append(svg('path',{d,fill:'url(#'+id+')'}));
   }
  }else{
   const layer=svg('g',{transform:'scale('+160/174+' .64)'});group.append(layer);
   for(const [tag,...values] of androidKeyboardArtwork){
    if(tag==='rect'){
     const [x,y,width,height,rx,fill,stroke]=values;
     layer.append(svg('rect',{x,y,width,height,rx,fill,stroke}));
    }else if(tag==='path'){
     const [d,fill,stroke]=values;
     layer.append(svg('path',{d,fill,stroke}));
    }else{
     const [x,y,size,fill,value]=values;
     const key=svg('text',{x,y,fill,'font-size':size,'font-family':'Arial','text-anchor':'middle','dominant-baseline':'central'});
     key.textContent=value;layer.append(key);
    }
   }
  }
  return group;
 }
 if(androidBadges.has(shape)){
  // All six pinned sidebar entries reference contact_badge_focused.
  const width=dimensions?.width??64,height=dimensions?.height??64;
  const artwork=svg('g',{class:'android-contact-badge',opacity:style.opacity??1,transform:'scale('+160/width+' '+64/height+')'});
  const fill=style.fill??'#2d5462';
  artwork.append(svg('rect',{width,height,fill,stroke:style.stroke??'#2f7d9a','stroke-width':style['stroke-width']??1}));
  const glyph=svg('g',{transform:'scale('+width/100+' '+height/100+')'});
  glyph.append(
   svg('path',{d:'M10 100A30 30 0 0 1 35 70A35 35 0 0 0 65 70A30 30 0 0 1 90 100Z',fill:'#3c6373'}),
   svg('circle',{cx:50,cy:40,r:29,fill:'#3c6373'}),
   svg('path',{d:'M30 50H70A22 22 0 0 1 30 50Z',fill}),
   svg('path',{d:'M80 100L100 80V100Z',fill:'#33b5e5'})
  );
  artwork.append(glyph);
  return artwork;
 }
 const contextBar=androidBarTemplate(shape);
 if(contextBar){
  const group=svg('g',{opacity:style.opacity??1});
  if(contextBar.split){
   const contextual=!contextBar.firstLabel;
   const landscape=contextBar.width===320;
   const width=landscape?280:174;
   const color=contextual&&(!landscape||contextBar.fill!=='#e6e6e6')?'#ffffff':'#999999';
   const layer=svg('g',{class:contextual?'android-contextual-split-bar':'android-split-bar',transform:'scale('+160/width+' '+64/70+')'});
   layer.append(svg('rect',{width,height:70,fill:'transparent'}));
   for(const y of [0,40])layer.append(svg('rect',{y,width,height:30,fill:style.fill}));
   for(const y of [46,52.5,59])layer.append(svg('rect',{x:landscape?260:155,y,width:5,height:5,fill:color}));
   layer.append(svg('path',{d:contextual?'M35 6V24M6 13L12 20L24 6':'M10 8L5 15L10 22',fill:'none',stroke:color,'stroke-width':1}));
   group.append(layer);
   return group;
  }
  group.append(svg('rect',{width:160,height:64,...style}));
  const landscape=contextBar.width===320;
  const layer=svg('g',{class:'android-contextual-bar',transform:'scale('+160/(landscape?280:174)+' '+64/30+')'});
  const line={fill:'none',stroke:'#ffffff','stroke-width':1};
  const controls=svg('g',{transform:'translate('+(landscape?105:0)+' 0)'});
  layer.append(
   svg('rect',{width:landscape?280:174,height:30,fill:style.fill,stroke:'none'}),
   svg('path',{d:'M6 13L12 20L24 6M35 6V24',...line,'stroke-dasharray':landscape?'none':'1 1'}),
   controls
  );
  controls.append(svg('rect',{x:100,y:6,width:18,height:18,...line,'stroke-dasharray':'1 1'}));
  for(const x of [102,110])for(const y of [8,16])controls.append(svg('rect',{x,y,width:6,height:6,fill:'#ffffff'}));
  controls.append(
   svg('path',{d:'M129 18L141 13A1.5 1.5 0 1 0 139 14M129 13L141 17A1.5 1.5 0 1 1 139 16M136 18V24H125V6H136V12',...line}),
   svg('rect',{x:155,y:9,width:10,height:15,...line}),
   svg('path',{d:'M157 13.5H163M157 11H160M157 16.5H160M157 19H161M155 21H153V6H163V9',...line})
  );
  group.replaceChildren(layer);
  return group;
 }
 const androidControl=androidControls.get(shape);
 if(androidControl){
  if(androidControl.label){
   const width=dimensions?.width??androidControl.width,height=dimensions?.height??androidControl.height;
   const radius=Math.min(width,height)*.15;
   return svg('rect',{width,height,rx:radius,...style,transform:'scale('+160/width+' '+64/height+')'});
  }
  const landscape=androidControl.width>200;
  const width=landscape?280:174;
  const artwork=svg('g',{transform:'scale('+160/width+' '+64/30+')'});
  artwork.append(svg('rect',{width,height:30,fill:style.fill,opacity:style.opacity??1}));
  artwork.append(svg('path',{d:'M10 8L5 15L10 22',fill:'none',stroke:'#999999','stroke-width':2,opacity:style.opacity??1}));
  for(const y of [6,12.5,19])artwork.append(svg('rect',{x:landscape?260:155,y,width:5,height:5,fill:'#999999',opacity:style.opacity??1}));
  return artwork;
 }
 if(Object.hasOwn(androidDevices,shape)){
  const {phone,landscape}=androidDevices[shape];
  const width=phone?200:472,height=phone?390:686;
  const group=svg('g',{transform:landscape
   ?'scale('+160/height+' '+64/width+') '+(phone?'translate('+height+' 0) rotate(90)':'translate(0 '+width+') rotate(-90)')
   :'scale('+160/width+' '+64/height+')'});
  for(const [tag,coordinates,fill] of androidDeviceGeometry[phone?'Phone2':'Tab2']){
   group.append(svg(tag,{...coordinates,...style,fill:fill==='none'?'none':style.fill,stroke:style.stroke,'stroke-width':dimensions?(style['stroke-width']??1):1,'fill-rule':'evenodd'}));
  }
  return group;
 }
 const stencil=libraryStencils.get(shape);
 if(stencil){
  const {width,height,parts}=stencil;
  const group=svg('g',{transform:`scale(${160/width} ${64/height})`});
  for(const [filled,strokeWidth,join,miter,tag,...geometry] of parts){
   const [x,y,w,h,radius]=geometry;
   const coords=tag==='path'?{d:x}:tag==='ellipse'?{cx:x+w/2,cy:y+h/2,rx:w/2,ry:h/2}:{x,y,width:w,height:h,...(radius?{rx:radius}:{})};
   const fill=filled&&style.fill!=='none'?(typeof filled==='string'?filled:style.fill):'none';
   const stroke=typeof strokeWidth==='object'?strokeWidth?.stroke:undefined;
   group.append(svg(tag,{...coords,...style,fill,stroke:style.stroke==='none'?'none':stroke??style.stroke,'stroke-width':typeof strokeWidth==='number'?strokeWidth:style['stroke-width'],
    ...(join?{'stroke-linejoin':join}:{}),...(miter?{'stroke-miterlimit':miter}:{})}));
  }
  return group;
 }
 if(Object.hasOwn(basicPartialRectangles,shape))return svg('path',{d:basicPartialRectangles[shape],...style,fill:'none'});
 const advanced=Object.hasOwn(advancedPrimitives,shape)?advancedPrimitives[shape]:null;
 if(advanced?.doubleOutline){
  const width=dimensions?.width??advanced.width,height=dimensions?.height??advanced.height;
  const stroke=style['stroke-width']??1;
  const ellipse=advanced.base==='Ellipse',rounded=advanced.base==='Rounded Rectangle';
  const margin=ellipse?Math.min(3+stroke,width/5,height/5):Math.max(2,stroke+1);
  const group=svg('g',{transform:'scale('+160/width+' '+64/height+')'});
  const outline=(inset,fill)=>{
   const w=width-2*inset,h=height-2*inset;
   return ellipse?svg('ellipse',{cx:width/2,cy:height/2,rx:w/2,ry:h/2,...style,fill}):
    svg('rect',{x:inset,y:inset,width:w,height:h,rx:rounded?Math.min(w,h)*.15:0,...style,fill});
  };
  group.append(outline(0,style.fill));
  if(width>2*margin&&height>2*margin)group.append(outline(margin,'none'));
  return group;
 }
 if(advanced?.flowOutline){
  const width=dimensions?.width??advanced.width,height=dimensions?.height??advanced.height;
  const group=svg('g',{transform:'scale('+160/width+' '+64/height+')'});
  const corner=Math.min(width/2,height,20);
  const end=width-Math.min(width,height/2),point=Math.min(end,width/4);
  const cap='H'+end+'Q'+width+' 0 '+width+' '+height/2+'Q'+width+' '+height+' '+end+' '+height;
  const paths={
   'Manual Input':'M0 '+height+'V'+Math.min(height,30)+'L'+width+' 0V'+height+'Z',
   'Loop Limit':'M'+corner+' 0H'+(width-corner)+'L'+width+' '+corner*.8+'V'+height+'H0V'+corner*.8+'Z',
   'Off Page Connector':'M0 0H'+width+'V'+height*5/8+'L'+width/2+' '+height+'L0 '+height*5/8+'Z',
   Delay:'M0 0'+cap+'H0Z',
   Display:'M0 '+height/2+'L'+point+' 0'+cap+'H'+point+'Z',
  };
  if(shape==='Tape Data'){
   group.append(svg('ellipse',{cx:width/2,cy:height/2,rx:width/2,ry:height/2,...style}),
    svg('path',{d:'M'+width/2+' '+height+'H'+width,...style,fill:'none'}));
  }else group.append(svg('path',{d:paths[shape],...style}));
  return group;
 }
 if(advanced?.arrowAngle!==undefined){
  const twoHeads=advanced.twoHeads;
  const right=[[80,35],[80,0],[100,50],[80,100],[80,65]];
  const points=twoHeads?[[0,50],[20,0],[20,35],...right,[20,65],[20,100]]:[[0,35],...right,[0,65]];
  const transform={0:([x,y])=>[x,y],90:([x,y])=>[100-y,x],180:([x,y])=>[100-x,100-y],270:([x,y])=>[y,100-x]}[advanced.arrowAngle];
  const d='M'+points.map(point=>{const [x,y]=transform(point);return x*1.6+' '+y*.64;}).join('L')+'Z';
  return svg('path',{d,...style});
 }
 if(advanced?.profile){
  const width=dimensions?.width??advanced.width,height=dimensions?.height??advanced.height;
  const thickness=Math.min(width,height)/5;
  const left=(width-thickness)/2,right=(width+thickness)/2;
  const top=(height-thickness)/2,bottom=(height+thickness)/2;
  const dx=Math.min(width,20),dy=Math.min(height,20);
  const mid=width/2,head=height*2/5;
  const paths={
   User:'M0 '+height+'C0 '+height*3/5+' 0 '+head+' '+mid+' '+head+'C'+width/6+' '+head+' '+width/6+' 0 '+mid+' 0C'+width*5/6+' 0 '+width*5/6+' '+head+' '+mid+' '+head+'C'+width+' '+head+' '+width+' '+height*3/5+' '+width+' '+height+'Z',
   Cross:'M0 '+top+'H'+left+'V0H'+right+'V'+top+'H'+width+'V'+bottom+'H'+right+'V'+height+'H'+left+'V'+bottom+'H0Z',
   Corner:'M0 0H'+width+'V'+dy+'H'+dx+'V'+height+'H0Z',
   Tee:'M0 0H'+width+'V'+dy+'H'+(width+dx)/2+'V'+height+'H'+(width-dx)/2+'V'+dy+'H0Z',
  };
  return svg('path',{d:paths[shape],...style,transform:'scale('+160/width+' '+64/height+')'});
 }
 if(advanced?.dataStore){
  const width=dimensions?.width??60,height=dimensions?.height??60;
  const depth=Math.min(height/2,Math.round(height/8)+(style['stroke-width']??1)-1);
  const group=svg('g',{transform:'scale('+160/width+' '+64/height+')'});
  const shell='M0 '+depth+'C0 '+(-depth/3)+' '+width+' '+(-depth/3)+' '+width+' '+depth+'V'+(height-depth)+'C'+width+' '+(height+depth/3)+' 0 '+(height+depth/3)+' 0 '+(height-depth)+'Z';
  const ribs=[1,1.5,2].map(level=>{
   const y=level*depth,control=y+depth;
   return 'M0 '+y+'C0 '+control+' '+width+' '+control+' '+width+' '+y;
  }).join('');
  group.append(svg('path',{d:shell,...style}),svg('path',{d:ribs,...style,fill:'none'}));
  return group;
 }
 if(advanced?.path){
  const outline=svg('path',{d:advanced.path,...style});
  if(!advanced.line)return outline;
  const group=svg('g',{});
  group.append(outline,svg('path',{d:advanced.line,...style,fill:'none'}));
  return group;
 }
 if(advanced?.base){
  const group=svg('g',{});
  const inner=advanced.divider?svg('path',{d:advanced.divider,...style,fill:'none'}):geometry(advanced.base,{...style,fill:'none'});
  if(!advanced.divider)inner.setAttribute('transform','translate(10 4) scale(.875 .875)');
  group.append(geometry(advanced.base,style),inner);return group;
 }
 if(Object.hasOwn(miscImages,shape)){
  const template=miscImages[shape];
  const width=dimensions?.width??template.width,height=dimensions?.height??template.height;
  const boxWidth=Math.min(width,template.imageSize??width),boxHeight=Math.min(height,template.imageSize??height);
  const imageWidth=template.stretch?boxWidth:Math.min(boxWidth,boxHeight*104/122);
  const imageHeight=template.stretch?boxHeight:imageWidth*122/104;
  const left=template.alignment==='Left'?Math.min(7,Math.max(0,width-boxWidth)):(width-boxWidth)/2;
  const top=template.vertical==='Bottom'?Math.min(7,Math.max(0,height-boxHeight)):(height-boxHeight)/2;
  const group=svg('g',{});
  group.append(svg('rect',{width:160,height:64,rx:10,...(template.frame?style:{fill:'transparent'})}));
  group.append(svg('image',{href:miscGearImage,x:(left+(boxWidth-imageWidth)/2)*160/width,y:(top+(boxHeight-imageHeight)/2)*64/height,
   width:imageWidth*160/width,height:imageHeight*64/height,preserveAspectRatio:'none',opacity:style.opacity??1}));
  return group;
 }
 const connector=Object.hasOwn(generalConnectors,shape)?generalConnectors[shape]:Object.hasOwn(miscConnectors,shape)?miscConnectors[shape]:null;
 if(connector){
  if(connector.isometric){
   const width=dimensions?.width??connector.width,height=dimensions?.height??connector.height;
   return svg('path',{d:isometricRoute(0,height,width,0,connector.vertical,160/width,64/height),...style,fill:'none'});
  }
  if(connector.flex){
   const width=dimensions?.width??connector.width,height=dimensions?.height??connector.height;
   const group=svg('g',{transform:'scale('+160/width+' '+64/height+')'});
   group.append(svg('path',{d:flexArrowPath(0,height,width,0,connector.heads),...style}));
   return group;
  }
  const dash=connector.pattern==='Dashed'?'3 3':connector.pattern==='Dotted'?'2 6':'none';
  const path=svg('path',{d:connector.path,'stroke-dasharray':dash,...style,fill:connector.solid?style.fill:'none'});
  if(!connector.head)return path;
  const group=svg('g',{});
  group.append(path,svg('path',{d:connector.head,fill:style.stroke,opacity:style.opacity??1}));
  return group;
 }
 if(Object.hasOwn(miscSketches,shape)){
  const sketch=miscSketches[shape];
  if(style.fill==='none')return geometry(sketch.geometry,style);
  const id='misc-sketch-'+(++sketchPatternSequence);
  const color=style.fill==='var(--sub)'?sketch.color:style.fill;
  const width=dimensions?.width??120,height=dimensions?.height??60;
  const rotation=shape==='Ellipse Sketch'?'':' rotate(45)';
  const pattern=svg('pattern',{id,width:8,height:8,patternUnits:'userSpaceOnUse',patternTransform:'scale('+160/width+' '+64/height+')'+rotation});
  if(shape==='Ellipse Sketch')pattern.append(svg('circle',{cx:4,cy:4,r:1,fill:color}));
  else pattern.append(svg('path',{d:shape==='Diamond Sketch'?'M0 4H8 M4 0V8':'M0 4H8',stroke:color,'stroke-width':shape==='Diamond Sketch'?1:4}));
  const defs=svg('defs',{});defs.append(pattern);
  const group=svg('g',{});group.append(defs,geometry(sketch.geometry,{...style,fill:'url(#'+id+')'}));
  return group;
 }
 if(shape==='Isometric Cube'){
  const depth=Math.min(32,64*(dimensions?.width??90)*Math.tan(15*Math.PI/200)/(dimensions?.height??100));
  const cube=svg('g',{});
  cube.append(svg('path',{d:'M80 0L160 '+depth+'V'+(64-depth)+'L80 64L0 '+(64-depth)+'V'+depth+'Z',...style}),
   svg('path',{d:'M0 '+depth+'L80 '+(2*depth)+'L160 '+depth+'M80 '+(2*depth)+'V64',...style,fill:'none'}));
  return cube;
 }
 if(shape==='Isometric Square'){
  const width=dimensions?.width??150,height=dimensions?.height??90;
  const slope=Math.tan(Math.PI/6),span=Math.min(width,height/slope);
  const x=80*span/width,y=32*span*slope/height;
  return svg('path',{d:'M'+(80-x)+' 32L80 '+(32-y)+'L'+(80+x)+' 32L80 '+(32+y)+'Z',...style});
 }
 if(Object.hasOwn(miscLinearShapes,shape)){
  const template=miscLinearShapes[shape];
  if(shape.endsWith('Brace')){
   const width=dimensions?.width??template.width,height=dimensions?.height??template.height;
   const radius=Math.min(10,width/2,height/4);
   const x=160*radius/width,y=64*radius/height;
   const path=svg('path',{d:'M160 0H'+(80+x)+'Q80 0 80 '+y+'V'+(32-y)+'Q80 32 '+(80-x)+' 32H0H'+(80-x)+'Q80 32 80 '+(32+y)+'V'+(64-y)+'Q80 64 '+(80+x)+' 64H160',...style,fill:'none'});
   if(shape.startsWith('Right'))path.setAttribute('transform','translate(160 0) scale(-1 1)');
   return path;
  }
  const vertical=shape.startsWith('Vertical');
  if(shape.endsWith('Crossbar')){
   const width=dimensions?.width??template.width,height=dimensions?.height??template.height;
   const d=vertical?'M0 0H'+width+'M0 '+height+'H'+width+'M'+width/2+' 0V'+height:'M0 0V'+height+'M'+width+' 0V'+height+'M0 '+height/2+'H'+width;
   return svg('path',{d,...style,fill:'none',transform:'scale('+160/width+' '+64/height+')'});
  }
  const scale=vertical?(dimensions?.width??template.width)/160:(dimensions?.height??template.height)/64;
  return svg('path',{d:vertical?'M80 0V64':'M0 32H160',...style,fill:'none','stroke-width':(style['stroke-width']??template.lineWidth)/scale});
 }
 if(shape==='Arc'||shape==='Zigzag'){
  const template=generalPrimitives[shape];
  const width=dimensions?.width??template.width,height=dimensions?.height??template.height;
  const group=svg('g',{transform:'scale('+160/width+' '+64/height+')'});
  const stroke=style['stroke-width']??1;
  if(shape==='Zigzag'){
   const steps=Math.min(10001,Math.max(2,Math.round(width/10)));
   const interval=width/steps,peak=Math.min(height/2,stroke);
   const points=Array.from({length:steps},(_,i)=>((i+.5)*interval)+' '+(i%2?height-peak:peak));
   group.append(svg('path',{d:'M0 '+height/2+'L'+points.join('L')+'L'+width+' '+height/2,...style,fill:'none'}));
   return group;
  }
  const rx=Math.max(0,width/2-(6+stroke)/2),ry=Math.max(0,height/2-(6+stroke)/2);
  const start=.6*Math.PI,end=.2*Math.PI;
  const x=width/2+Math.sin(end)*rx,y=height/2-Math.cos(end)*ry;
  const dx=rx*Math.cos(end),dy=ry*Math.sin(end),distance=Math.hypot(dx,dy)||1;
  const ux=dx/distance,uy=dy/distance;
  const tail=(back,side)=>(x-back*ux-side*uy)+' '+(y-back*uy+side*ux);
  const d='M'+(width/2+Math.sin(start)*rx)+' '+(height/2-Math.cos(start)*ry)+'A'+rx+' '+ry+' 0 1 1 '+tail(4,0);
  group.append(svg('path',{d,...style,fill:'none'}),svg('path',{d:'M'+x+' '+y+'L'+tail(7,-3.5)+'L'+tail(5,0)+'L'+tail(7,3.5)+'Z',fill:style.stroke,opacity:style.opacity??1}));
  return group;
 }
 if(Object.hasOwn(miscOutlines,shape))return svg('path',{d:miscOutlines[shape],...style,fill:'none'});
 if(shape==='Waypoint'){
  const width=dimensions?.width??20,height=dimensions?.height??20;
  const radius=2+(style['stroke-width']??1);
  const waypoint=svg('g',{});
  waypoint.append(svg('rect',{width:160,height:64,fill:'transparent'}),
   svg('ellipse',{cx:80,cy:32,rx:160*radius/width,ry:64*radius/height,fill:style.stroke,opacity:style.opacity??1}));
  return waypoint;
 }
 if(shape==='Shape Group')return svg('rect',{width:160,height:64,...style});
 if(shape==='Shape Group Triangle')return svg('path',{d:'M0 0L160 32L0 64Z',...style});
 if(shape==='Cylinder'){
  const cap=Math.min(32,960/(dimensions?.height??80));
  const shapeGroup=svg('g',{});
  shapeGroup.append(
   svg('path',{d:`M0 ${cap}A80 ${cap} 0 0 1 160 ${cap}V${64-cap}A80 ${cap} 0 0 1 0 ${64-cap}Z`,...style}),
   svg('path',{d:`M160 ${cap}A80 ${cap} 0 0 1 0 ${cap}`,...style,fill:'none'})
  );
  return shapeGroup;
 }
 if(shape==='Internal Storage'){
  const column=Math.min(160,3200/(dimensions?.width??80));
  const row=Math.min(64,1280/(dimensions?.height??80));
  const shapeGroup=svg('g',{});
  shapeGroup.append(svg('rect',{width:160,height:64,...style}),svg('path',{d:'M0 '+row+'H160M'+column+' 0V64',...style,fill:'none'}));
  return shapeGroup;
 }
 if(shape==='Cube'){
  const width=dimensions?.width??120;
  const height=dimensions?.height??80;
  const depth=Math.min(width,height,20);
  const x=160*depth/width,y=64*depth/height;
  const group=svg('g',{});
  group.append(
   svg('path',{d:'M0 0H'+(160-x)+'L160 '+y+'V64H'+x+'L0 '+(64-y)+'Z',...style}),
   svg('path',{d:'M0 0H'+(160-x)+'L160 '+y+'H'+x+'Z',fill:'#000','fill-opacity':0.05,opacity:style.opacity??1}),
   svg('path',{d:'M0 0L'+x+' '+y+'V64L0 '+(64-y)+'Z',fill:'#000','fill-opacity':0.1,opacity:style.opacity??1}),
   svg('path',{d:'M'+x+' 64V'+y+'L0 0M'+x+' '+y+'H160',...style,fill:'none'})
  );
  return group;
 }
 if(shape==='Note'||shape==='Card'||shape==='Misc: Note'){
  const width=dimensions?.width??80,height=dimensions?.height??100;
  const corner=Math.min(width,height,shape==='Misc: Note'?20:chamfer===undefined?30:chamfer*width/160);
  const x=160*corner/width,y=64*corner/height;
  if(shape==='Card')return svg('path',{d:'M'+x+' 0H160V64H0V'+y+'Z',...style});
  const group=svg('g',{});
  if(shape==='Misc: Note'){
   group.setAttribute('transform','rotate(180 80 32)');
   group.style.filter='drop-shadow(-2px -2px 1px #0004)';
  }
  group.append(
   svg('path',{d:'M0 0H'+(160-x)+'L160 '+y+'V64H0Z',...style}),
   svg('path',{d:'M'+(160-x)+' 0V'+y+'H160Z',fill:'#000','fill-opacity':0.05,opacity:style.opacity??1}),
   svg('path',{d:'M'+(160-x)+' 0V'+y+'H160',...style,fill:'none'})
  );
  return group;
 }
 if(shape==='Actor'){
  const actor=svg('g',{});
  actor.append(
   svg('ellipse',{cx:80,cy:8,rx:40,ry:8,...style}),
   svg('path',{d:'M80 16V'+(128/3)+'M0 '+(64/3)+'H160M0 64L80 '+(128/3)+'L160 64',...style,fill:'none'})
  );
  return actor;
 }
 const paths={
  Diamond:'M80 0L160 32L80 64L0 32Z',
  Triangle:'M0 0L160 32L0 64Z',
  Hexagon:(()=>{const inset=Math.min(80,3200/(dimensions?.width??120));return 'M'+inset+' 0H'+(160-inset)+'L160 32L'+(160-inset)+' 64H'+inset+'L0 32Z';})(),
  Parallelogram:(()=>{const inset=Math.min(160,3200/(dimensions?.width??120));return 'M0 64L'+inset+' 0H160L'+(160-inset)+' 64Z';})(),
  Trapezoid:(()=>{const inset=Math.min(80,3200/(dimensions?.width??120));return 'M0 64L'+inset+' 0H'+(160-inset)+'L160 64Z';})(),
  Tape:'M0 12.8Q40 35.84 80 12.8Q120 -10.24 160 12.8V51.2Q120 28.16 80 51.2Q40 74.24 0 51.2Z',
  'Wedge Callout':(()=>{
   const halfBase=Math.min(80,1600/(dimensions?.width??120));
   const center=Math.max(halfBase,Math.min(160-halfBase,60));
   return 'M0 0H160V64H'+(center+halfBase)+'L40 96L'+(center-halfBase)+' 64H0Z';
  })(),
  'Data Storage':(()=>{
   const inset=Math.min(160,3200/(dimensions?.width??100));
   return 'M'+inset+' 0H160Q'+(160-2*inset)+' 32 160 64H'+inset+'Q'+(-inset)+' 32 '+inset+' 0Z';
  })(),
  Container:'M0 0H160V64H0Z',
  'Vertical Container':'M0 0H160V64H0Z M0 '+Math.min(64,2560/(dimensions?.height??200))+'H160',
  'Advanced Container':'M0 0H160V64H0Z M0 '+Math.min(64,2560/(dimensions?.height??200))+'H160',
  'Horizontal Container':'M0 0H160V64H0Z M'+Math.min(160,6400/(dimensions?.width??200))+' 0V64',
  'List Item':'M0 0H160V64H0Z',
  Or:'M0 0Q160 0 160 32Q160 64 0 64Q80 32 0 0Z',
  And:'M0 0Q160 0 160 32Q160 64 0 64Z',
  'Cylinder/Database':'M0 13C0 -4 160 -4 160 13V53C160 70 0 70 0 53ZM0 13C0 30 160 30 160 13',
  Cloud:'M40 16C8 16 0 32 25.6 35.2C0 42.24 28.8 57.6 49.6 51.2C64 64 112 64 128 51.2C160 51.2 160 38.4 140 32C160 19.2 128 6.4 100 12.8C80 3.2 48 3.2 40 16Z',
  Document:'M0 0H160V54.4Q120 37.12 80 54.4Q40 71.68 0 54.4V9.6Z',
  Folder:'M4 12H57L69 24H156V61H4Z',
  Callout:(()=>{
   const bottom=64-Math.min(64,1920/(dimensions?.height??80));
   const base=Math.min(160,80+3200/(dimensions?.width??120));
   return 'M0 0H160V'+bottom+'H'+base+'L80 64V'+bottom+'H0Z';
  })(),Step:(()=>{const inset=Math.min(160,3200/(dimensions?.width??120));return 'M0 0H'+(160-inset)+'L160 32L'+(160-inset)+' 64H0L'+inset+' 32Z';})(),
  'Swimlane/Container':'M4 4H156V60H4Z M4 21H156',
  'Collaboration Pool':'M4 2H156V62H4Z M20 2V62 M20 32H156',
  'Choreography Task':'M15 2H145Q154 2 154 11V53Q154 62 145 62H15Q6 62 6 53V11Q6 2 15 2Z M6 17H154 M6 47H154',
  Class:'M4 2H156V62H4Z M4 23H156 M4 43H156',
  Interface:'M4 2H156V62H4Z M4 32H156 M4 46H156',
  Component:'M19 2H155V62H19V45H6V35H29V45H19M19 35V26H6V16H29V26H19Z',
  Package:'M4 4H62L76 19H156V62H4Z M4 19H76',
  Frame:'M4 2H156V62H4Z M4 18H57L70 2',
  Activation:'M69 2H91V62H69Z',
  'Predefined Process':'M4 4H156V60H4Z M23 4V60M137 4V60',
  'Manual Input':'M5 17L155 4V60H5Z',Delay:'M5 4H100C162 4 162 60 100 60H5Z',
  'Directional Arrow':'M6 24H115V9L154 32L115 55V40H6Z',
  'Double Arrow':'M5 32L40 9V24H120V9L155 32L120 55V40H40V55Z',
 };
 if(shape==='Lifeline'){
  const shell=svg('g',{});shell.append(svg('rect',{x:25,y:2,width:110,height:25,...style}),svg('path',{d:'M80 27V62',...style,fill:'none','stroke-dasharray':'4 3'}));return shell;
 }
 if(shape==='Provided Interface'||shape==='Required Interface'){
  const shell=svg('g',{});const d=shape==='Provided Interface'?'M31 32H97M121 32A12 12 0 1 0 97 32A12 12 0 1 0 121 32':'M31 32H102M116 18A14 14 0 0 0 116 46';
  shell.append(svg('path',{d,...style,fill:'none'}));return shell;
 }
 if(shape==='Initial State'||shape==='Final State'){
  const shell=svg('g',{});
  shell.append(svg('circle',{cx:80,cy:32,r:shape==='Initial State'?12:17,...style,fill:shape==='Initial State'?style.stroke:'none'}));
  if(shape==='Final State')shell.append(svg('circle',{cx:80,cy:32,r:11,fill:style.stroke}));return shell;
 }
 if(shape==='Text'||shape==='Textbox'||shape==='Vertical List'||Object.hasOwn(miscText,shape))return svg('rect',{width:160,height:64,fill:'transparent'});
 if(shape==='Process Bar'||shape==='Advanced List Item')return svg('rect',{width:160,height:64,fill:'transparent'});
 if(paths[shape])return svg('path',{d:paths[shape],...style});
 if(shape.endsWith(' Event')){
  const g=svg('g',{});
  g.append(svg('circle',{cx:80,cy:32,r:28,...style,'stroke-width':shape==='End Event'?4:style['stroke-width']}));
  if(shape==='Intermediate Event')g.append(svg('circle',{cx:80,cy:32,r:23,...style,fill:'none'}));
  if(shape==='Timer Event')g.append(svg('circle',{cx:80,cy:32,r:15,...style,fill:'none'}),svg('path',{d:'M80 21V32L88 37',...style,fill:'none'}));
  if(shape==='Message Event')g.append(svg('path',{d:'M65 23H95V42H65Z M65 23L80 34L95 23',...style,fill:'none'}));
  if(shape==='Signal Event')g.append(svg('path',{d:'M80 18L96 44H64Z',...style,fill:'none'}));
  return g;
 }
 if(['Circle','Ellipse'].includes(shape))return svg('ellipse',{cx:80,cy:32,rx:80,ry:32,...style});
 if(shape.endsWith(' Gateway')){
  const g=svg('g',{});g.append(geometry('Diamond',style));
  const symbols={'Exclusive Gateway':'×','Parallel Gateway':'+','Inclusive Gateway':'○','Event-Based Gateway':'◇','Complex Gateway':'✳'};
  const label=svg('text',{x:80,y:40,'text-anchor':'middle',fill:style.stroke,'font-size':26});label.textContent=symbols[shape]||'';g.append(label);return g;
 }
 if(['Task','User Task','Service Task','Manual Task','Script Task'].includes(shape)){
  const g=svg('g',{});g.append(svg('rect',{width:160,height:64,rx:8,...style}));
  const glyphs={'User Task':'M19 12a3 3 0 1 0-6 0a3 3 0 1 0 6 0M10 22v-1c0-5 12-5 12 0v1Z','Service Task':'M15 9h4v3l3 2l3-1v4l-3 1l-1 3l1 3h-4l-1-3l-3-1l-3 1v-4l3-1Z','Manual Task':'M10 19v-5h3v4v-8h3v7v-9h3v9v-7h3v8l3-2v5l-4 5h-7Z','Script Task':'M11 9H22V23H11Z M13 13H20 M13 16H20 M13 19H18'};
  if(glyphs[shape])g.append(svg('path',{d:glyphs[shape],...style,fill:'none'}));return g;
 }
 if(shape==='Process'){
  const process=svg('g',{});
  process.append(svg('rect',{width:160,height:64,...style}),svg('path',{d:'M16 0V64M144 0V64',...style,fill:'none'}));
  return process;
 }
 if(shape==='Square')return svg('rect',{width:160,height:64,...style});
 if(shape==='Rounded Rectangle'&&dimensions){
  const {width,height}=dimensions,radius=Math.min(width,height)*.15;
  return svg('rect',{width:160,height:64,rx:160*radius/width,ry:64*radius/height,...style});
 }
 return svg('rect',{width:160,height:64,rx:shape==='Rectangle'?0:9,...style});
}
let relationMarkerSequence=0;
function decorateRelationEdge(group,path,relation){
 const color=path.getAttribute('stroke');
 if(relation.notation==='dashed'||relation.dashed)path.setAttribute('stroke-dasharray','2 4');
 if(relation.notation==='double'){
  const d=path.getAttribute('d');
  const [x1,y1,x2,y2]=d.match(/-?\d+(?:\.\d+)?/g).map(Number);
  const length=Math.hypot(x2-x1,y2-y1)||1;
  const dx=2*(y1-y2)/length,dy=2*(x2-x1)/length;
  for(const sign of [-1,1])group.append(svg('path',{d,transform:`translate(${sign*dx} ${sign*dy})`,fill:'none',stroke:color,'stroke-width':1.5,'pointer-events':'none'}));
  path.setAttribute('stroke-opacity','0');path.setAttribute('stroke-width','7');
 }
 for(const side of ['start','end']){
  const symbol=relation[side];if(!symbol)continue;
  const id='relation-marker-'+(++relationMarkerSequence),defs=svg('defs',{});
  const marker=svg('marker',{id,viewBox:'-26 -18 52 36',markerWidth:52,markerHeight:36,markerUnits:'userSpaceOnUse',orient:'auto'});
  if(relation.uml){
   const transform=side==='start'?'scale(-1 1)':'scale(1 1)';
   const common={fill:'#ffffff',stroke:color,'stroke-width':1.5,transform};
   if(symbol==='umlOpen')marker.append(svg('path',{d:'M-6 -4L0 0L-6 4',...common,fill:'none'}));
   else if(symbol==='interfaceOval')marker.append(svg('circle',{cx:-4,cy:0,r:4,...common}));
   else if(symbol==='interfaceSocket')marker.append(svg('path',{d:'M-5 -5A5 5 0 0 1 -5 5',...common,fill:'none'}));
   else marker.append(svg('rect',{x:-15,y:-8,width:15,height:16,...common}));
  }else if(relation.notation==='crow'){
   const glyphs={ERzeroToMany:'M0 -7L-10 0L0 7 M-19 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0',ERoneToMany:'M0 -7L-10 0L0 7 M-13 -7V7',ERmandOne:'M-5 -7V7 M-12 -7V7',ERone:'M-6 -7V7',ERzeroToOne:'M-5 -7V7 M-18 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0',ERmany:'M0 -7L-10 0L0 7'};
   const transform=side==='start'?'scale(-1 1)':'scale(1 1)';
   if(symbol==='blockThin')marker.append(svg('path',{d:'M0 0L-12 -4V4Z',fill:color,stroke:color,transform}));
   else if(relation.badge!==undefined&&symbol==='ERzeroToMany'){
    marker.append(svg('path',{d:glyphs.ERmany,fill:'none',stroke:color,'stroke-width':1.5,transform}),
     svg('circle',{cx:-15,cy:0,r:4,fill:relation.open?'#ffffff':color,stroke:color,transform}));
   }else marker.append(svg('path',{d:glyphs[symbol],fill:'none',stroke:color,'stroke-width':1.5,transform}));
  }else{
   const label=svg('text',{x:side==='start'?5:-5,y:-5,'text-anchor':side==='start'?'start':'end',fill:color,'font-size':12});
   label.textContent=symbol;marker.append(label);
  }
  defs.append(marker);group.append(defs);path.setAttribute('marker-'+side,`url(#${id})`);
 }
}
function drawRelationBadge(group,path,relation,label){
 if(relation?.name==='Object Flow'&&relation.uml){
  const length=path.getTotalLength(),{x,y}=path.getPointAtLength(length/2);
  const before=path.getPointAtLength(Math.max(0,length/2-1)),after=path.getPointAtLength(Math.min(length,length/2+1));
  const angle=Math.atan2(after.y-before.y,after.x-before.x)*180/Math.PI,stroke=path.getAttribute('stroke');
  const symbol=svg('g',{transform:`translate(${x} ${y}) rotate(${angle})`,'pointer-events':'none'});
  symbol.append(svg('rect',{x:-15,y:-15,width:30,height:30,fill:'#ffffff',stroke}),
   svg('path',{d:'M-21 -4L-15 0L-21 4',fill:'none',stroke}));
  group.append(symbol);return;
 }
 if(!relation?.badge&&!relation?.caption)return;
 const {x,y}=path.getPointAtLength(path.getTotalLength()/2);
 const badge=svg('g',{'pointer-events':'none'});
 if(relation.badge)badge.append(svg('rect',{x:x-40,y:y-15,width:80,height:30,rx:15,fill:'#ffffff',stroke:path.getAttribute('stroke')}));
 const text=svg('text',{x,y:relation.badge?y:y-10,fill:relation.badge?'#334155':path.getAttribute('stroke'),'font-size':11,
  'text-anchor':'middle','dominant-baseline':'central'});
 text.textContent=label??(relation.badge||relation.caption);badge.append(text);group.append(badge);
}
let sapMarkerSequence=0;
function styleSapConnector(attributes,connector,parent){
 attributes.stroke=connector.color;
 attributes['stroke-width']=connector.weight;
 if(connector.dash)attributes['stroke-dasharray']=connector.dash;
 if(connector.from||connector.to){
  const id='sap-arrow-'+(++sapMarkerSequence);
  const defs=svg('defs',{});
  const marker=svg('marker',{id,viewBox:'0 0 7 6',refX:7,refY:3,markerWidth:connector.markerSize??7,markerHeight:connector.markerSize??6,markerUnits:'userSpaceOnUse',orient:'auto-start-reverse'});
  marker.append(svg('path',{d:connector.thin?'M0 1.5L7 3L0 4.5Z':'M0 1L7 3L0 5Z',fill:connector.color}));
  defs.append(marker);parent.append(defs);
  if(connector.from)attributes['marker-start']='url(#'+id+')';
  if(connector.to)attributes['marker-end']='url(#'+id+')';
 }
}
let sapIconGradientSequence=0;
function drawSapIcon(href,width,height,style={}){
 const group=svg('g',{opacity:style.opacity??1});
 const id='sap-icon-gradient-'+(++sapIconGradientSequence);
 const defs=svg('defs',{});
 const gradient=svg('linearGradient',{id,x1:'100%',y1:'0%',x2:'0%',y2:'0%'});
 gradient.append(svg('stop',{offset:'0%', 'stop-color':style.fill??'#EDEFF0'}),svg('stop',{offset:'100%', 'stop-color':style.gradientColor??'#FCFCFC'}));
 defs.append(gradient);group.append(defs);
 group.append(svg('ellipse',{cx:width/2,cy:height/2,rx:width/2,ry:height/2,fill:style.fill==='none'?'none':'url(#'+id+')',stroke:style.stroke??'#D5DADD','stroke-width':style['stroke-width']??1,'vector-effect':'non-scaling-stroke'}));
 group.append(svg('image',{x:width*.2,y:height*.2,width:width*.6,height:height*.6,href}));
 return group;
}
function stencilPreview(shape){
 const zones=gcpCellTemplates.get(shape);
 if(zones){
  const preview=svg('svg',{viewBox:'-4 -4 '+(zones.width+8)+' '+(zones.height+8),'aria-hidden':'true'});
  function append(cells,parent){
   for(const cell of cells){
    const node=gcpZoneNode(cell,cell.x,cell.y);
    const sx=node.width/160,sy=node.height/64;
    const group=svg('g',{transform:'translate('+node.x+' '+node.y+')'});
    const surface=svg('g',{transform:'scale('+sx+' '+sy+')'});
    surface.append(geometry(node.kind,{fill:node.fillEnabled?node.fill:'none',stroke:node.lineEnabled?node.stroke:'none',
     'stroke-width':node.lineWidth,'vector-effect':'non-scaling-stroke'},null,null,node),shapeLabel(node,sx,sy,true));
    group.append(surface);append(cell.children,group);parent.append(group);
   }
  }
  append(zones.cells,preview);return preview;
 }
 const gcpPath=gcpPaths.get(shape);
 if(gcpPath){
  const preview=svg('svg',{viewBox:'-5 -15 '+(gcpPath.width+10)+' 30','aria-hidden':'true'});
  const attributes={d:'M0 0H'+gcpPath.width,fill:'none'};
  styleSapConnector(attributes,gcpPath,preview);preview.append(svg('path',attributes));return preview;
 }
 const cumulus=cumulusStencils.get(shape);
 if(cumulus&&!cumulus.image){
  const preview=svg('svg',{viewBox:'-5 -5 '+(cumulus.width+10)+' '+(cumulus.height+10),'aria-hidden':'true'});
  if(cumulus.type==='edge'){
   const attributes={d:'M8 '+(cumulus.height-8)+'L'+(cumulus.width-8)+' 8',fill:'none'};
   styleSapConnector(attributes,cumulusConnectors.get(shape),preview);
   preview.append(svg('path',attributes));
  }else if(cumulus.cells){
   for(const {geometry:{x,y,width,height},style,label} of cumulus.cells){
    if(style.fillColor)preview.append(svg('rect',{x,y,width,height,fill:style.fillColor}));
    const text=svg('text',{x:x+width/2,y:y+height/2,fill:style.fontColor,'font-size':12,
     'font-weight':style.fontStyle==='1'?'bold':'normal','text-anchor':'middle','dominant-baseline':'central'});
    text.textContent=label;preview.append(text);
   }
  }else preview.append(svg('rect',{width:cumulus.width,height:cumulus.height,fill:cumulus.style.fillColor}));
  return preview;
 }
 if(aws18Arrows.has(shape)){
  const preview=svg('svg',{viewBox:'-8 -8 176 80','aria-hidden':'true'});
  const fit=svg('g',{transform:'translate(0 26) scale(1 .1875)'});
  fit.append(drawAws18Arrow(aws18Arrows.get(shape),{stroke:'#545b64'}));preview.append(fit);return preview;
 }
 if(sapBrandLogos.has(shape)){
  const name=sapBrandLogos.get(shape);
  const preview=svg('svg',{viewBox:`0 0 ${37+name.length*10} 19`,'aria-hidden':'true'});
  preview.append(svg('image',{width:37,height:19,href:sapComponentsBtpImage,preserveAspectRatio:'none'}));
  if(name){
   const caption=svg('text',{x:37,y:9.5,'dominant-baseline':'central',fill:'var(--text)',
    'font-family':'Helvetica, Arial','font-size':16,'font-weight':'bold'});
   caption.textContent=name;preview.append(caption);
  }
  return preview;
 }
 const sapBrand=sapBrandText.get(shape);
 if(sapBrand){
  const preview=svg('svg',{viewBox:`0 0 ${Math.max(120,sapBrand.length*10)} 30`,'aria-hidden':'true'});
  const label=svg('text',{x:4,y:15,'dominant-baseline':'central',fill:'var(--text)',
   'font-family':'Helvetica, Arial','font-size':16,'font-weight':'bold'});
  label.textContent=sapBrand;preview.append(label);
  return preview;
 }
 const sapNumber=sapNumbers.get(shape);
 if(sapNumber){
  const preview=svg('svg',{viewBox:'-1 -1 32 32','aria-hidden':'true'});
  const id='sap-number-gradient-'+(++sapNumberGradientSequence),defs=svg('defs',{});
  const gradient=svg('linearGradient',{id,x1:'0%',y1:'0%',x2:'100%',y2:'0%'});
  gradient.append(svg('stop',{offset:'0%','stop-color':sapNumber.fill}),svg('stop',{offset:'100%','stop-color':sapNumber.gradientColor}));
  defs.append(gradient);
  const number=svg('text',{x:15,y:15,'text-anchor':'middle','dominant-baseline':'central',fill:'#FFFFFF',
   'font-family':'Helvetica, Arial','font-size':16,'font-weight':'bold'});
  number.textContent=sapNumber.name;
  preview.append(defs,svg('circle',{cx:15,cy:15,r:15,fill:'url(#'+id+')'}),number);
  return preview;
 }
 const sapArea=sapAreaShapes.get(shape);
 if(sapArea){
  const stacked=Boolean(sapArea.member),area=stacked?sapAreaShapes.get(sapArea.member):sapArea;
  const {width=160,height=160,radius=12}=area,extra=stacked?sapAreaStackOffsets[0]:0;
  const preview=svg('svg',{viewBox:`-2 -2 ${width+extra+4} ${height+extra+4}`,'aria-hidden':'true'});
  for(const offset of stacked?sapAreaStackOffsets:[0]){
   preview.append(svg('rect',{x:offset,y:offset,width,height,rx:radius,fill:area.fill,stroke:area.stroke??'#0070F2','stroke-width':1.5,'stroke-dasharray':area.dash??'none'}));
  }
  return preview;
 }
 if(shape===sapComponentsBiggerBox){
  const preview=svg('svg',{viewBox:'-2 -2 634 444','aria-hidden':'true'});
  for(const [kind,,x,y,width,height,fill,stroke] of sapComponentsBiggerRects){
   preview.append(svg('rect',{x,y,width,height,fill,stroke,rx:sapComponentsBiggerRadius.get(kind),'stroke-width':1.5}));
  }
  preview.append(svg('image',{x:20,y:20,width:37,height:19,href:sapComponentsBtpImage,preserveAspectRatio:'none'}));
  for(const [name,x,y,fill] of [['BTP',57,35,'#002A86'],['Subaccount',30,81,'#000000']]){
   const label=svg('text',{x,y,fill,'font-family':'Arial','font-size':16,'font-weight':'bold'});
   label.textContent=name;preview.append(label);
  }
  return preview;
 }
 const nestedFrame=sapComponentsFrames.get(shape);
 if(nestedFrame){
  const {name,width,height,fill,stroke}=nestedFrame;
  const preview=svg('svg',{viewBox:`-2 -2 ${width+4} ${height+4}`,'aria-hidden':'true'});
  preview.append(svg('rect',{width,height,fill,rx:12,stroke,'stroke-width':1.5}),
   svg('rect',{x:20,y:55,width:width-40,height:height-75,fill:'#ffffff',rx:12,stroke,'stroke-width':1.5}));
  if(name){
   const title=svg('text',{x:20,y:26,fill:'#000000','font-family':'Arial','font-size':16,'font-weight':'bold'});
   title.textContent=name;preview.append(title);
  }
  return preview;
 }
 if(shape===sapComponentsBtp){
  const preview=svg('svg',{viewBox:'-2 -2 294 254','aria-hidden':'true'});
  const label=svg('text',{x:57,y:35,fill:'#002A86','font-family':'Arial','font-size':16,'font-weight':'bold'});
  label.textContent='BTP';
  preview.append(svg('rect',{width:290,height:250,rx:16,fill:'#EBF8FF',stroke:'#0070F2','stroke-width':1.5}),
   svg('image',{x:20,y:20,width:37,height:19,href:sapComponentsBtpImage,preserveAspectRatio:'none'}),label);
  return preview;
 }
 const solutionBox=sapComponentsSolutionBoxes.get(shape);
 if(solutionBox){
  const {label,width,height,image}=solutionBox;
  const preview=svg('svg',{viewBox:'-2 -2 204 74','aria-hidden':'true'});
  preview.append(svg('rect',{width:200,height:70,rx:10,fill:'#ffffff',stroke:'#0070F2','stroke-width':2}),
   svg('image',{x:15,y:(70-height)/2,width,height,href:image,preserveAspectRatio:'none'}));
  for(const [index,line] of label.split('\n').entries()){
   const text=svg('text',{x:30+width,y:31+index*19,fill:'#000000','font-family':'Arial','font-size':16,'font-weight':'bold'});
   text.textContent=line;preview.append(text);
  }
  return preview;
 }
 if(shape===sapComponentsLegend){
  const preview=svg('svg',{viewBox:'0 0 210 130','aria-hidden':'true'});
  const label=(value,x,y,size,fill,bold=false)=>{
   const text=svg('text',{x,y,fill,'font-family':'Arial','font-size':size,'font-weight':bold?'bold':'normal'});
   text.textContent=value;preview.append(text);
  };
  preview.append(svg('rect',{width:210,height:130,fill:'#F5F6F7'}));
  label('Legend',8,17,12,'#000000',true);
  for(const y of sapComponentsLegendRows){
   const style={d:'M15 '+y+'H80',fill:'none'};
   styleSapConnector(style,sapConnectors.get(sapComponentsLegendConnector),preview);
   preview.append(svg('path',style));label('Description #1',92,y+3,10,'#556B82');
  }
  return preview;
 }
 if(shape===sapComponentsUserClients){
  const preview=svg('svg',{viewBox:'-3 -3 236 256','aria-hidden':'true'});
  const [user,frame,client,device,title,endpoint]=sapComponentsClientNodes;
  preview.append(svg('rect',{x:frame.x,y:frame.y,width:frame.width,height:frame.height,rx:3.5,fill:frame.fill,stroke:frame.stroke,'stroke-width':1.5}));
  for(const {x,y,width,height,image} of [user,client])preview.append(svg('image',{x,y,width,height,href:image,preserveAspectRatio:'none'}));
  for(const [node,y] of [[user,60],[device,212],[title,230]]){
   const label=svg('text',{x:node.x+node.width/2,y,'text-anchor':'middle','font-size':node.text.Size,'font-weight':node.text.Bold?'bold':'normal',fill:node.text['Font Color']??'currentColor'});
   label.textContent=node.name;preview.append(label);
  }
  for(const [index,[source,target]] of [[user,frame],[frame,endpoint]].entries()){
   const [connectorKind]=sapComponentsUserClientEdges[index];
   const connector=sapConnectors.get(connectorKind),style={d:sapProtocolPath(source,target,connector),fill:'none'};
   styleSapConnector(style,connector,preview);preview.append(svg('path',style));
  }
  return preview;
 }

 const protocol=sapProtocolLayouts.get(shape);
 if(protocol){
  const preview=svg('svg',{viewBox:'-4 -4 '+(protocol.width+8)+' '+(protocol.height+8),'aria-hidden':'true'});
  const nodes=protocol.nodes.map(([x,y,kind,t])=>t?{x,y,width:t.width,height:t.height}:{x,y,width:0,height:0});
  for(const [from,to,id] of protocol.edges){
   const connector=sapConnectors.get(id),attributes={d:sapProtocolPath(nodes[from],nodes[to],connector),fill:'none'};
   styleSapConnector(attributes,connector,preview);preview.append(svg('path',attributes));
  }
  for(const [x,y,kind,t] of protocol.nodes)if(t){
   const badge=svg('g',{transform:'translate('+x+' '+y+') scale('+t.width/160+' '+t.height/64+')'});
   badge.append(drawDiagramComposite(t,{}));preview.append(badge);
  }
  return preview;
 }
 if(shape===sapIdpProtocols){
  const preview=svg('svg',{viewBox:'-4 -4 208 104','aria-hidden':'true'});
  for(const [d,id] of [['M36 0V20',sapIdpGreen],['M36 36V50',sapIdpGreen],['M119 0V20',sapIdpPurple],['M119 36V48H130V54',sapIdpElbow]]){
   const attributes={d,fill:'none'};styleSapConnector(attributes,sapConnectors.get(id),preview);preview.append(svg('path',attributes));
  }
  for(const [x,width,template] of [[0,72,sapSamlLabelTemplate],[100,38,sapScimTemplate]]){
   const badge=svg('g',{transform:'translate('+x+' 20) scale('+width/160+' .25)'});
   badge.append(drawDiagramComposite(template,{}));preview.append(badge);
  }
  preview.append(svg('image',{x:22,y:60,width:28,height:28,href:sapIdpImageData}));
  sapIdpCaption.split('\n').forEach((line,index)=>{
   const label=svg('text',{x:62,y:70+12*index,fill:'#556B82','font-size':10,'font-family':'Helvetica, Arial'});
   label.textContent=line;preview.append(label);
  });
  return preview;
 }
 if(shape===sapSamlOidc){
  const preview=svg('svg',{viewBox:'-4 -4 128 108','aria-hidden':'true'});
  const label=svg('g',{transform:'translate(0 84) scale(.45 .25)'});
  label.append(drawDiagramComposite(sapSamlLabelTemplate,{}));preview.append(label);
  for(const [d,id] of [['M36 0V84',sapSamlIncoming],['M72 92H120',sapSamlOutgoing]]){
   const attributes={d,fill:'none'};
   styleSapConnector(attributes,sapConnectors.get(id),preview);
   preview.append(svg('path',attributes));
  }
  return preview;
 }
 if(shape===sapUserAndClient){
  const preview=svg('svg',{viewBox:'-26 -4 150 165','aria-hidden':'true'});
  for(const [,name,width,height,y,image] of sapUserClientNodes){
   preview.append(svg('image',{x:0,y,width,height,href:image}));
   name.split('\n').forEach((line,i)=>{
    const label=svg('text',{x:14,y:y+height+12+i*12,'text-anchor':'middle','font-size':12,fill:'currentColor'});
    label.textContent=line;preview.append(label);
   });
  }
  for(const d of ['M14 58V80','M38 102.5H120']){
   const style={d,fill:'none'};
   styleSapConnector(style,sapConnectors.get(sapUserClientConnector),preview);
   preview.append(svg('path',style));
  }
  return preview;
 }
 const sap=sapConnectors.get(shape);
 if(sap){
  const preview=svg('svg',{viewBox:'0 0 160 64','aria-hidden':'true'});
  const attributes={d:sap.height?(sapDefaultConnectors.has(shape)?'M20 22H80V42H140':'M20 42H80V22H140'):'M20 32H140',fill:'none'};
  styleSapConnector(attributes,sap,preview);
  preview.append(svg('path',attributes));
  return preview;
 }
 const widget=androidWidgets.get(shape);
 if(widget){
  const preview=svg('svg',{viewBox:'-4 -4 168 72','aria-hidden':'true'});
  const ratio=Math.min(160/widget.width,64/widget.height);
  const width=widget.width*ratio,height=widget.height*ratio;
  const fit=svg('g',{transform:'translate('+(160-width)/2+' '+(64-height)/2+') scale('+width/160+' '+height/64+')'});
  fit.append(geometry(shape,{}));preview.append(fit);
  return preview;
 }
 if(androidBadges.has(shape)){
  const preview=svg('svg',{viewBox:'-4 -4 72 72','aria-hidden':'true'});
  const fit=svg('g',{transform:'scale(.4 1)'});
  fit.append(geometry(shape,{}));preview.append(fit);
  return preview;
 }
 const buttonTemplate=androidControls.get(shape)||androidSectionHeaders.get(shape);
 if(buttonTemplate?.label){
  const {width,height,label,fill,stroke,textColor,lineWidth}=buttonTemplate;
  const ratio=144/width;
  const preview=svg('svg',{viewBox:'-4 -4 168 72','aria-hidden':'true'});
  const group=svg('g',{transform:'translate(8 '+(32-height*ratio/2)+') scale('+width*ratio/160+' '+height*ratio/64+')'});
  group.append(geometry(shape,{fill,stroke,'stroke-width':lineWidth},undefined,undefined,{width,height}));
  group.append(shapeLabel({kind:shape,name:label,width,height,text:{Size:10,'Font Color':textColor,...(androidSectionHeaders.has(shape)?{Alignment:'Left',Font:'Arial'}:{})}},width/160,height/64,true));
  preview.append(group);
  return preview;
 }
 const advanced=Object.hasOwn(advancedPrimitives,shape)?advancedPrimitives[shape]:null;
 if(advanced?.doubleOutline||advanced?.flowOutline||advanced?.arrowAngle!==undefined||advanced?.profile||advanced?.dataStore||advanced?.divider||['Sort','Collate','Switch'].includes(shape)){
  const {width,height}=advancedPrimitives[shape];
  const ratio=Math.min(152/width,60/height);
  const thumbnail=svg('svg',{viewBox:'-4 -4 168 72','aria-hidden':'true'});
  const fit=svg('g',{transform:'translate('+(80-width*ratio/2)+' '+(32-height*ratio/2)+') scale('+width*ratio/160+' '+height*ratio/64+')'});
  fit.append(geometry(shape,{fill:'var(--sub)',stroke:'var(--green)','stroke-width':1},undefined,undefined,{width,height}));
  thumbnail.append(fit);return thumbnail;
 }
 if(Object.hasOwn(miscImages,shape)){
  const template=miscImages[shape],{width,height}=template;
  const ratio=Math.min(152/width,(template.caption&&template.outside?46:60)/height);
  const thumbnail=svg('svg',{viewBox:'-4 -4 168 72','aria-hidden':'true'});
  const fit=svg('g',{transform:'translate('+(80-width*ratio/2)+' '+(30-height*ratio/2)+') scale('+width*ratio/160+' '+height*ratio/64+')'});
  fit.append(geometry(shape,{fill:'var(--sub)',stroke:'var(--green)','stroke-width':2},undefined,undefined,{width,height}));
  if(template.caption){
   const text={Alignment:template.alignment||'Center',Vertical:template.vertical||'Middle',Left:template.alignment==='Left'?46:0,Bold:template.bold,'Font Color':'var(--green)'};
   fit.append(shapeLabel({kind:shape,name:template.caption,width,height,text},width/160,height/64,true));
  }
  thumbnail.append(fit);return thumbnail;
 }
 if(Object.hasOwn(miscLinearShapes,shape)){
  const {width,height,lineWidth=1}=miscLinearShapes[shape];
  const ratio=Math.min(144/width,60/height);
  const outline=svg('svg',{viewBox:'-4 -4 168 72','aria-hidden':'true'});
  const fit=svg('g',{transform:'translate('+(80-width*ratio/2)+' '+(32-height*ratio/2)+') scale('+width*ratio/160+' '+height*ratio/64+')'});
  fit.append(geometry(shape,{fill:'none',stroke:'var(--green)','stroke-width':lineWidth},undefined,undefined,{width,height}));
  outline.append(fit);return outline;
 }
 if(shape==='Misc: Note'){
  const thumbnail=svg('svg',{viewBox:'-4 -4 72 72','aria-hidden':'true'});
  const fit=svg('g',{transform:'scale(.4 1)'});
  fit.append(geometry(shape,{fill:'#fff9b2',stroke:'none'},undefined,undefined,{width:150,height:150}));
  thumbnail.append(fit);
  return thumbnail;
 }
 const el=svg('svg',{viewBox:'-4 -4 168 72','aria-hidden':'true'});
 if(['Rectangle','Rounded Rectangle','Ellipse','Square','Circle','Text','Textbox','Process','Diamond','Parallelogram','Hexagon','Triangle','Cylinder','Cloud','Document','Internal Storage','Cube','Step','Trapezoid','Tape','Note','Card','Callout','Wedge Callout','Actor','Or','And','Data Storage','Container','Vertical Container','Horizontal Container','List Item','Isometric Cube','Isometric Square','Waypoint','Arc','Zigzag'].includes(shape)){
  const {width:w,height:h}=generalPrimitives[shape];
  const width=Math.min(160,64*w/h),height=width*h/w;
  const fit=svg('g',{transform:'translate('+((160-width)/2)+' '+((64-height)/2)+') scale('+width/160+' '+height/64+')'});
  fit.append(geometry(shape,{fill:shape==='List Item'?'transparent':'var(--sub)',stroke:shape==='List Item'?'none':'var(--green)','stroke-width':2},undefined,undefined,{width:w,height:h}));
  if(['Text','Textbox','Vertical Container','Horizontal Container','List Item'].includes(shape)){
   const template=generalPrimitives[shape];
   fit.append(shapeLabel({...template,kind:shape,name:template.name??shape,text:{...template.text,'Font Color':'var(--green)'}},w/160,h/64,true));
  }
  el.append(fit);return el;
 }
 const alibabaCloud=alibabaCloudStencils.get(shape);
 if(alibabaCloud){
  const width=Math.min(160,64*alibabaCloud.width/alibabaCloud.height),height=width*alibabaCloud.height/alibabaCloud.width;
  const fit=svg('g',{transform:`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`});
  fit.append(drawAlibabaCloudStencil(alibabaCloud,{fill:'#ff6a00',stroke:'none'}));el.append(fit);return el;
 }
 const aws17Group=aws17GroupFrames.get(shape);
 if(aws17Group){
  const {width:w,height:h,badge}=aws17Group,width=Math.min(160,64*w/h),height=width*h/w;
  const fit=svg('g',{transform:`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`});
  fit.append(drawAws17Group(aws17Group,aws17Group));
  if(badge){
   const [id,x,y,bw,bh]=badge;
   const layer=svg('g',{transform:`translate(${160*x/w} ${64*y/h}) scale(${bw/w} ${bh/h})`});
   layer.append(drawVendorIcon(aws17GroupBadges.get('AWS17 / Groups: '+id),{}));fit.append(layer);
  }
  el.append(fit);return el;
 }
 if(shape===aws17SpotFleet){
  const fit=svg('g',{transform:`translate(${(160-64*200/230)/2} 0) scale(${64*200/230/160} 1)`});
  fit.append(drawAws17SpotFleet({fill:'none',stroke:'#000000'}));
  const spot=svg('g',{transform:`translate(16 0) scale(${43/200} ${40/230})`});
  spot.append(drawVendorIcon(aws17ComputeStencils.get('AWS17 / Compute: spot_instance'),{}));
  fit.append(spot);el.append(fit);return el;
 }
 const icon=salesforceIcons.get(shape)??aws17Stencils.get(shape)??networkVectorStencils.get(shape);
 if(icon){
  const width=Math.min(160,64*icon.width/icon.height),height=width*icon.height/icon.width;
  const fit=svg('g',{transform:`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`});
  fit.append(drawVendorIcon(icon,{}));el.append(fit);return el;
 }
 const salesforce=salesforceComponents.get(shape);
 if(salesforce){
  const width=Math.min(160,64*salesforce.width/salesforce.height),height=width*salesforce.height/salesforce.width;
  const fit=svg('g',{transform:`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`});
  fit.append(drawSalesforceComponent(salesforce,salesforce.parts[0]));el.append(fit);return el;
 }
 const mockText=mockupText.get(shape);
 if(mockText){
  const {width:w,height:h,label,text}=mockText;
  const width=Math.min(160,64*w/h),height=width*h/w;
  const fit=svg('g',{transform:`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`});
  fit.append(drawMockupText(mockText,mockText));
  if(label)fit.append(shapeLabel({kind:shape,name:label,width:w,height:h,text},w/160,h/64));
  el.append(fit);
  return el;
 }
 const navigation=mockupNavigation.get(shape);
 if(navigation){
  const width=Math.min(160,64*navigation.width/navigation.height),height=width*navigation.height/navigation.width;
  const fit=svg('g',{transform:`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`});
  fit.append(drawMockupNavigation(navigation,navigation));el.append(fit);
  return el;
 }
 const misc=mockupMisc.get(shape);
 if(misc){
  const width=Math.min(160,64*misc.width/misc.height),height=width*misc.height/misc.width;
  const fit=svg('g',{transform:`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`});
  fit.append(drawMockupMisc(misc,misc));el.append(fit);
  return el;
 }
 const markup=mockupMarkup.get(shape);
 if(markup){
  const width=Math.min(160,64*markup.width/markup.height),height=width*markup.height/markup.width;
  const fit=svg('g',{transform:`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`});
  fit.append(drawMockupMarkup(markup,markup));el.append(fit);
  return el;
 }
 const graphic=mockupGraphics.get(shape);
 if(graphic){
  const width=Math.min(160,64*graphic.width/graphic.height),height=width*graphic.height/graphic.width;
  const fit=svg('g',{transform:`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`});
  fit.append(drawMockupGraphic(graphic,graphic));el.append(fit);
  return el;
 }
 const form=mockupForms.get(shape);
 if(form){
  const width=Math.min(160,64*form.width/form.height),height=width*form.height/form.width;
  const fit=svg('g',{transform:`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`});
  fit.append(drawMockupForm(form,form));el.append(fit);
  return el;
 }
 const container=mockupContainers.get(shape);
 if(container){
  const width=Math.min(160,64*container.width/container.height),height=width*container.height/container.width;
  const fit=svg('g',{transform:`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`});
  fit.append(drawMockupContainer(container,mockupContainerColors));el.append(fit);
  return el;
 }
 const mockup=mockupButtons.get(shape);
 if(mockup){
  const width=Math.min(160,64*mockup.width/mockup.height),height=width*mockup.height/mockup.width;
  const fit=svg('g',{transform:`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`});
  fit.append(drawMockupButton(mockup,mockup));el.append(fit);
  return el;
 }
 const sitemap=sitemapStencils.get(shape);
 if(sitemap){
  const fit=svg('g',{transform:'translate(25.142857) scale(.685714286 1)'});
  const label=svg('text',{x:80,y:8,fill:'#ffffff','font-size':11,'text-anchor':'middle'});
  label.textContent=sitemap.name;
  fit.append(drawSitemap(sitemap,{fill:sitemapColor,stroke:'none'}),label);el.append(fit);
  return el;
 }
 const kubernetes=kubernetesStencils.get(shape);
 if(kubernetes){
  el.setAttribute('viewBox','-10 -4 180 72');
  const fit=svg('g',{transform:'translate(46.666667) scale(.416666667 1)'});
  fit.append(drawKubernetes(kubernetes,kubernetesColors));el.append(fit);
  return el;
 }
 const relation=relationStencil(shape);
 if(relation){
  const line=svg('path',{d:'M10 32L150 32',fill:'none',stroke:'var(--green)','stroke-width':3});
  decorateRelationEdge(el,line,relation);el.append(line);drawRelationBadge(el,line,relation);return el;
 }
 const extra=bootstrapExtras.get(shape);
 if(extra){
  el.append(drawBootstrapExtra(extra,{fill:extra.fill||'none',stroke:extra.stroke||'none','stroke-width':extra.layout.border}));
  if(extra.label){
   const caption=svg('text',{x:80,y:38,fill:extra.color||'#172b4d','font-size':extra.label.length>20?9:17,'text-anchor':'middle'});
   caption.textContent=extra.label;el.append(caption);
  }
  return el;
 }
 const composite=diagramComposites.get(shape);
 if(composite){
  const art=drawDiagramComposite(composite,{});
  if(shape===sapLegendShort||shape===sapEssentialsCloud||shape===sapWideDiagramTitle||shape===sapLegend||shape===sapDiagramTitle||sapEssentialsComposites.has(shape)||sapAnnotations.has(shape)||shape.startsWith('Atlassian: Button (')||shape===atlassianCheckboxGroup||atlassianFlags.has(shape)||atlassianInlineDialogs.has(shape)||atlassianInlineEdits.has(shape)||shape===atlassianInlineMessage||shape===atlassianCompositeKeys[13]||shape===atlassianCompositeKeys[14]||shape===atlassianCompositeKeys[15]||atlassianModalDialogs.has(shape)||atlassianAvatarSelects.has(shape)||shape===atlassianErrorMessage||shape===atlassianProgressTracker||shape===atlassianRadioGroup||atlassianSingleSelects.has(shape)||atlassianTables.has(shape)||isAtlassianRemovableTag(shape)||/^Atlassian: (?:Text field|Password field|Compact text field) variant [1-4]$/.test(shape)||shape==="Atlassian: Text field with placeholder text variant 1"||shape.startsWith("Atlassian: Text field with tooltip variant ")||atlassianToggles.has(shape)||atlassianDiscussions.has(shape)||atlassianDatePickers.has(shape)||/^Atlassian: (?:Text field variant 5|Text field with required fields variant 1|Disabled text field variant [12]|Error message field variant [12])$/.test(shape)){
   const width=Math.min(160,64*composite.width/composite.height),height=width*composite.height/composite.width;
   const fit=svg('g',{transform:'translate('+(160-width)/2+' '+(64-height)/2+') scale('+width/160+' '+height/64+')'});
   fit.append(art);el.append(fit);
  }else el.append(art);
  return el;
 }
 const app=atlassianVectorTemplates.get(shape);
 if(app?.vector){
  const outline=geometry(shape,{fill:app.glyph||'#101214',stroke:'none','stroke-width':1});
  const width=Math.min(160,64*app.width/app.height),height=width*app.height/app.width;
  outline.setAttribute('transform',`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`);
  el.append(outline);return el;
 }
 const atlassian=diagramPrimitive(shape);
 if(shape===issueShape){
  const node={kind:shape,width:200,height:50,name:'Task description',text:{Size:12,Alignment:'Left',Vertical:'Top',Top:18,Left:-6,Font:'Arial','Font Color':'#172b4d'}};
  const fit=svg('g',{transform:'translate(0 12) scale(1 .625)'});
  fit.append(geometry(shape,{fill:'#eeeeee',stroke:'#a8adb0','stroke-width':1}),shapeLabel(node,200/160,50/64,true));
  el.append(fit);
  return el;
 }
 if(shape===atlassianCheckboxOff){
  const node={kind:shape,width:12,height:12,name:atlassian.label,text:{Size:12,Font:'Arial',Alignment:'Left','Font Color':'#000000'}};
  const fit=svg('g',{transform:'translate(8 14) scale(.225 .5625)'});
  fit.append(geometry(shape,{fill:atlassian.fill,stroke:atlassian.stroke,'stroke-width':1}),shapeLabel(node,12/160,12/64,true));
  el.append(fit);
  return el;
 }
 if(atlassian&&(atlassian.banner||shape===atlassianBreadcrumb||atlassianStandaloneButtons.has(shape)||isAtlassianLozenge(shape)||isAtlassianTag(shape))){
  const height=160*atlassian.height/atlassian.width;
  const fit=svg('g',{transform:'translate(0 '+(64-height)/2+') scale(1 '+height/64+')'});
  const node={kind:shape,name:atlassian.label,width:atlassian.width,height:atlassian.height,text:{Size:atlassian.size,Bold:atlassian.bold,Font:'Arial',Alignment:atlassian.align==='left'?'Left':'Center','Font Color':atlassian.color}};
  fit.append(geometry(shape,{fill:atlassian.fill||'none',stroke:isAtlassianLozenge(shape)?atlassian.stroke:'none','stroke-width':2}),shapeLabel(node,node.width/160,node.height/64,true));
  el.append(fit);
  return el;
 }
 if(atlassian&&(isAtlassianAvatar(shape)||isAtlassianBadge(shape))){
  const {width,height,label,fill,color,size,bold}=atlassian;
  const fitWidth=64*width/height;
  const fit=svg('g',{transform:'translate('+(160-fitWidth)/2+' 0) scale('+fitWidth/160+' 1)'});
  fit.append(geometry(shape,{fill,stroke:'none'}),shapeLabel({kind:shape,width,height,name:label,text:{Size:size,Bold:bold,'Font Color':color,'Word Wrap':false}},width/160,height/64,true));
  el.append(fit);
  return el;
 }
 if(atlassian){
  const style={fill:atlassian?atlassian.fill||'none':'#eeeeee',stroke:atlassian?atlassian.stroke||'none':'#a8adb0','stroke-width':2};
  el.append(geometry(shape,style));
  const value=atlassian?.label??'Task description';
  if(value){
   const left=atlassian?.align==='left'||shape===issueShape;
   const label=svg('text',{x:atlassian?.banner?17:left?9:80,y:shape===issueShape?44:38,'text-anchor':left?'start':'middle',fill:atlassian?.color||'#172b4d','font-size':atlassian?.banner?4.5:value.length>20?8:17,'font-weight':atlassian?.bold?'700':'400'});
   label.textContent=value;el.append(label);
  }
  return el;
 }
 const selection=androidSelection.get(shape);
 if(selection){
  el.append(drawAndroidSelection({kind:shape,table:androidSelectionTable(selection)},{fill:'none',stroke:'#33b5e5','stroke-width':1}));
  el.setAttribute('viewBox','-4 -6 168 76');
  return el;
 }
 const clipart=libraryImageEntries.get(shape);
 if(clipart){
  const ratio=clipart.width?clipart.width/clipart.height:1;
  const width=Math.min(160,64*ratio),height=width/ratio;
  if(clipart.sapIcon){
   const icon=drawSapIcon(clipart.url,width,height);icon.setAttribute('transform','translate('+((160-width)/2)+' '+((64-height)/2)+')');el.append(icon);
  }else el.append(svg('image',{x:(160-width)/2,y:(64-height)/2,width,height,href:clipart.url}));
  return el;
 }
 const control=androidControls.get(shape)||androidSectionHeaders.get(shape),contextBar=androidBarTemplate(shape),detail=androidDetailShapes.get(shape),spinner=androidSpinners.get(shape),androidFinal=androidFinalShapes.get(shape);
 const style=control?{fill:control.fill,stroke:control.stroke||'none','stroke-width':control.lineWidth*2}:contextBar?{fill:contextBar.fill,stroke:'none'}:androidNavigationStencils.has(shape)?{fill:'#1a1a1a',stroke:'#999999','stroke-width':2}:androidProgress.has(shape)?{fill:'#33b5e5',stroke:'#33b5e5','stroke-width':1}:androidQuickscroll.has(shape)?{fill:'#33b5e5',stroke:'#66d5f5','stroke-width':1}:{fill:'var(--sub)',stroke:'var(--green)','stroke-width':3};
 const template=tableTemplate(shape);
 const outline=template?drawTable({kind:shape,name:template.title||'Table',table:{...template,cells:miscTableCells(template)}},{...style,fill:template.fillEnabled===false?'none':template.fill||style.fill,stroke:template.stroke||style.stroke,'stroke-width':template.lineWidth??style['stroke-width']}):geometry(shape,androidFinal?{fill:androidFinal.fill||'none',stroke:androidFinal.stroke||'none'}:spinner?{fill:spinner.fill||'none',stroke:spinner.stroke,'stroke-width':1}:detail?{...style,fill:detail.fill,stroke:'none'}:style);
 const searchPanel=iosSearchPanels.get(shape);
 const messagePanel=iosMessagePanels.get(shape);
 const iosMiscPreview=iosMiscStencils.get(shape);
 const utilityPreview=iosUtilityControls.get(shape);
 const backgroundPreview=ios6Backgrounds.get(shape);
 const ios6BarPreview=ios6ButtonBars.get(shape)||(shape==="iOS6: Button group, horizontal"?ios6HorizontalGroup:null);
 const pinPreview=ios6Pins.get(shape);
 const screenPreview=ios6ScreenControls.get(shape);
 if(screenPreview){
  const width=Math.min(160,64*screenPreview.width/screenPreview.height),height=width*screenPreview.height/screenPreview.width;
  const fit=svg('g',{transform:`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`});
  fit.append(drawIos6ScreenControl(screenPreview,screenPreview));el.replaceChildren(fit);
  return el;
 }
 const ios6ChoicePreview=ios6Selections.get(shape);
 const ios6DialogPreview=ios6Dialogs.get(shape);
 const navigationPreview=androidNavigationStencils.get(shape);
 const previewSize=(navigationPreview&&androidNavigationSize(navigationPreview))||androidQuickscroll.get(shape)||androidProgress.get(shape)||androidMenus.get(shape)||ios6Progress.get(shape)||ios6Media.get(shape)||pinPreview||ios6CaptionedArtwork.get(shape)||ios6Locations.get(shape)||ios6Keyboards.get(shape)||ios6LegacyIcons.get(shape)||ios6DialogPreview||ios6Forms.get(shape)||ios6ChoicePreview||ios6Navigation.get(shape)||ios6TopBars.get(shape)||ios6AppBars.get(shape)||ios6BarPreview||backgroundPreview||ios6Devices.get(shape)||utilityPreview||iosMiscPreview||iosKeyboards.get(shape)||(messagePanel?{width:messagePanel.width??164,height:messagePanel.height}:searchPanel)||iosSegmentedBars.get(shape)||iosAppBars.get(shape)||iosIcons.get(shape)||iosDevices.get(shape)||iosControls.get(shape)||libraryStencils.get(shape)||dataFlowShapes.get(shape)||entityRelationShapes.get(shape)||androidFinal||(Object.hasOwn(androidDevices,shape)?androidDevices[shape]:null);
 if(androidFinal?.type==='status'||androidFinal?.type==='tabs'){
  const ratio=160/androidFinal.width,height=androidFinal.height*ratio;
  const fit=svg('g',{transform:'translate(0 '+(64-height)/2+') scale(1 '+height/64+')'});
  const node={kind:shape,name:androidFinal.type==='tabs'?androidTabCaptions:'12:00',width:androidFinal.width,height:androidFinal.height,text:androidFinal.type==='tabs'?undefined:androidStatusText};
  fit.append(outline,shapeLabel(node,node.width/160,node.height/64,true));
  el.append(fit);
  return el;
 }
 if(previewSize){
  const width=Math.min(160,64*previewSize.width/previewSize.height),height=width*previewSize.height/previewSize.width;
  const fit=svg('g',{transform:`translate(${(160-width)/2} ${(64-height)/2}) scale(${width/160} ${height/64})`});
  fit.append(pinPreview?drawIos6Pin(pinPreview,{fill:pinPreview.fill,stroke:pinPreview.stroke}):ios6DialogPreview?drawIos6Dialog(ios6DialogPreview,{fill:"#497198",stroke:"#dddddd"}):ios6ChoicePreview?drawIos6Selection(ios6ChoicePreview,{fill:"#ffffff",stroke:"#666666"}):ios6BarPreview?drawIos6ButtonBar(ios6BarPreview,{fill:"#ffffff",stroke:ios6BarPreview.horizontal?"#444444":"#c4c4c4"}):backgroundPreview?drawIos6Artwork(backgroundPreview,{fill:backgroundPreview.fill,stroke:backgroundPreview.stroke}):utilityPreview?drawIosUtilityControl(utilityPreview,{fill:utilityPreview.fill,stroke:utilityPreview.fill}):iosMiscPreview?drawIosArtwork(iosMiscPreview,{fill:iosMiscPreview.fill,stroke:iosMiscPreview.stroke,'stroke-width':iosMiscPreview.lineWidth}):messagePanel?drawIosMessagePanel(messagePanel,{fill:messagePanel.fill}):searchPanel?drawIosSearchPanel(searchPanel,{fill:searchPanel.fill}):outline);el.append(fit);
 }else el.append(outline);
 if(control?.label){
  const caption=svg('text',{x:80,y:39,'text-anchor':'middle',fill:control.textColor,'font-size':18});
  caption.textContent=control.label;el.append(caption);
 }
 if(detail){
  const width=Math.min(160,detail.width*64/detail.height),height=width*detail.height/detail.width;
  const fit=svg('g',{transform:'translate('+(160-width)/2+' '+(64-height)/2+') scale('+width/160+' '+height/64+')'});
  fit.append(outline,shapeLabel({kind:shape,name:detail.labels.join('\n'),width:detail.width,height:detail.height,text:{Size:12,Font:'Arial','Font Color':'#ffffff'}},detail.width/160,detail.height/64,true));
  el.replaceChildren(fit);
  return el;
 }
 if(contextBar&&!contextBar.split){
  const ratio=160/contextBar.width;
  const fit=svg('g',{transform:'translate(0 '+(64-30*ratio)/2+') scale('+ratio+' '+ratio+')'});
  const outlineFit=svg('g',{transform:'scale('+contextBar.width/160+' '+30/64+')'});
  outlineFit.append(outline);
  const label=svg('text',{x:42,y:19,fill:androidContextualText(contextBar)['Font Color'],'font-size':12,'font-family':'Arial','font-weight':'700'});
  label.textContent='Action';
  fit.append(outlineFit,label);
  el.replaceChildren(fit);
  return el;
 }
 if(contextBar?.split){
  const ratio=160/contextBar.width;
  const fit=svg('g',{transform:'translate(0 '+(64-70*ratio)/2+') scale('+ratio+' '+ratio+')'});
  const outlineFit=svg('g',{transform:'scale('+contextBar.width/160+' '+70/64+')'});
  outlineFit.append(outline);fit.append(outlineFit);
  for(const [y,value] of [[19,contextBar.firstLabel||'Contextual'],[59,'Action']]){
   const label=svg('text',{x:contextBar.width/2,y,fill:androidContextualText(contextBar)['Font Color'],'font-size':12,'font-family':'Arial','font-weight':'700','text-anchor':'middle'});
   label.textContent=value;fit.append(label);
  }
  el.replaceChildren(fit);
  return el;
 }
 if(spinner){
  const ratio=160/spinner.width,height=spinner.height*ratio;
  const fit=svg('g',{transform:'translate(0 '+(64-height)/2+') scale(1 '+height/64+')'});
  fit.append(outline,shapeLabel({kind:shape,name:'Item',width:spinner.width,height:spinner.height,text:androidSpinnerText(spinner)},spinner.width/160,spinner.height/64,true));
  el.replaceChildren(fit);
  return el;
 }

 if(Object.hasOwn(generalConnectors,shape)&&generalConnectors[shape].caption){
  const label=svg('text',{x:80,y:38,'text-anchor':'middle',fill:'var(--green)','font-size':17});
  label.textContent=generalConnectors[shape].caption.split('\n')[0];el.append(label);
  if(shape==='Connector with Labels'){
   for(const [x,value] of [[20,'Source'],[136,'Target']]){
    const terminal=svg('text',{x,y:18,'text-anchor':'middle',fill:'var(--green)','font-size':12});
    terminal.textContent=value;el.append(terminal);
   }
  }
 }
 if(shape==='Process Bar'){
  const title=svg('text',{x:80,y:17,'text-anchor':'middle',fill:'var(--green)','font-size':13});
  title.textContent='Process Bar';el.append(title);
  for(let index=0;index<3;index++){
   const step=geometry('Step',style,undefined,undefined,{width:100,height:57});
   step.setAttribute('transform',`translate(${5+index*47} 23) scale(.33 .53)`);
   const label=svg('text',{x:27+index*47,y:44,'text-anchor':'middle',fill:'var(--green)','font-size':10});
   label.textContent='Step '+(index+1);el.append(step,label);
  }
 }
 if(shape==='Advanced Container'||shape==='Advanced List Item'){
  const label=svg('text',{x:shape==='Advanced Container'?80:12,y:shape==='Advanced Container'?8:36,'text-anchor':shape==='Advanced Container'?'middle':'start',fill:'var(--green)','font-size':shape==='Advanced Container'?8:15});
  label.textContent=shape.slice(9);el.append(label);
 }
 if(Object.hasOwn(miscText,shape)){
  const template=miscText[shape];
  const label=svg('text',{x:80,y:32,'dominant-baseline':'central','text-anchor':'middle',fill:'var(--green)','font-size':20,'font-weight':template.text?.Bold?'700':'400','text-decoration':template.text?.Underline?'underline':'none'});
  if(template.transform)label.setAttribute('transform',`translate(80 32) ${template.transform} translate(-80 -32)`);
  const lines=miscLabelLines({...template,kind:shape});
  if(shape==='Curved Text')el.append(curvedLabel(label,lines[0],80,37,132,49));
  else if(lines.length>1){
   label.setAttribute('font-size',12);
   lines.forEach((line,index)=>{const part=svg('tspan',{x:80,y:15+index*14});part.textContent=line;label.append(part);});
  }else{label.textContent=lines[0];if(shape==='Timestamp')label.setAttribute('font-size',10);}
  el.append(label);
 }
 if(shape==='Shape Group'){
  el.append(svg('path',{d:'M20 19L40 32L20 45Z',...style}));
  const label=svg('text',{x:80,y:36,'text-anchor':'middle',fill:'var(--green)','font-size':13});
  label.textContent='Label';el.append(label);
 }
 return el;
}
let pages=[{name:'Page-1',nodes:[],seed:false}], page=0, selected=null, tab='Diagram', zoom=1, pan={x:0,y:0}, drag=null;
const past=[], future=[];
const snapshot=()=>({pages:structuredClone(pages),page,title:$('title').value,defaultStyle:structuredClone(defaultStyle)});
function checkpoint(state=snapshot()){past.push(state);future.length=0;$('save').hidden=false;}
function restore(state){additionalSelection.clear();tagFilter=null;defaultStyle=extractShapeStyle(state.defaultStyle||{});connectionSource=null;freehand=null;pages=state.pages;page=state.page;$('title').value=state.title;selected=null;tab='Diagram';renderPages();resetView();}
function applyHistoryStep(from,to){if(from.length){to.push(snapshot());restore(from.pop());$('save').hidden=false;}}
const additionalSelection=new Set();
function selectedShapes(){
 const nodes=pages[page].nodes;
 return nodes.filter((node,index)=>(index===selected||additionalSelection.has(node))&&shapeVisible(node));
}
function selectShapes(shapes){
 const nodes=pages[page].nodes;
 additionalSelection.clear();selected=shapes.length?nodes.indexOf(shapes[shapes.length-1]):null;
 for(const shape of shapes.slice(0,-1))additionalSelection.add(shape);
 tab=shapes.length?'Style':'Diagram';render();
}
function groupMembers(node){
 return node.groupId?pages[page].nodes.filter(item=>item.groupId===node.groupId&&shapeVisible(item)):[node];
}
const containerKinds=new Set(['Shape Group','UML 2.5: Diagram','Container','Vertical Container','Horizontal Container','Advanced Container','Process Bar',...Array.from(mockupContainers).filter(([,t])=>['group','BrowserWindow','Window','horizontal','vertical'].includes(t.type)).map(([key])=>key)]);
for(const kind of aws17GroupFrames.keys())containerKinds.add(kind);
for(const [kind,cell] of gcpZoneCells){
 if(cell.children.length||cell.points?.length)containerKinds.add(kind);
}
function ensureNodeId(node,nodes){
 if(node.nodeId)return node.nodeId;
 const ids=new Set(nodes.map(item=>item.nodeId));
 let number=1;while(ids.has('shape-'+number))number++;
 node.nodeId='shape-'+number;return node.nodeId;
}
function movingShapes(node){
 const members=new Set(groupMembers(node));
 for(const member of members){
  if(!member.nodeId)continue;
  for(const child of pages[page].nodes)if(child.containerId===member.nodeId){
   members.add(child);
   for(const sibling of groupMembers(child))members.add(sibling);
  }
 }
 return [...members];
}
function setShapeContainer(node,point){
 if(node.containerId&&pages[page].nodes.some(parent=>parent.nodeId===node.containerId&&mockupMiscFrames.has(parent.kind)))return;
 const nodes=pages[page].nodes,excluded=new Set(movingShapes(node));
 const centerX=point?.x??node.x+(node.width??160)/2,centerY=point?.y??node.y+(node.height??64)/2;
 const candidates=nodes.filter(candidate=>(containerKinds.has(candidate.kind)||candidate.kind===sapComponentsClientFrame||candidate.kind===sapComponentsLegend||candidate.kind===sapComponentsBtp||sapComponentsFrameKinds.has(candidate.kind)||candidate.kind===sapComponentsBiggerBox||sapComponentsSolutionBoxes.has(candidate.kind))&&!excluded.has(candidate)&&
  (candidate.layerId||'background')===(node.layerId||'background')&&shapeVisible(candidate)&&
  pointInsideContainer(candidate,centerX,centerY));
 const parent=candidates.reverse().sort((a,b)=>(a.width??160)*(a.height??64)-(b.width??160)*(b.height??64))[0];
 if(!parent){delete node.containerId;return;}
 node.containerId=ensureNodeId(parent,nodes);
}
function pointInsideContainer(node,x,y){
 const halfWidth=(node.width??160)/2,halfHeight=(node.height??64)/2;
 const dx=x-node.x-halfWidth,dy=y-node.y-halfHeight;
 const angle=(node.angle??0)*Math.PI/180,cos=Math.cos(angle),sin=Math.sin(angle);
 return Math.abs(dx*cos+dy*sin)<=halfWidth&&Math.abs(dy*cos-dx*sin)<=halfHeight;
}
function nextGroupId(nodes){
 const used=new Set(nodes.map(node=>node.groupId));
 let index=1;while(used.has('group-'+index))index++;
 return 'group-'+index;
}
function groupSelection(){
 const chosen=selectedShapes();if(chosen.length<2)return;
 const members=[...new Set(chosen.flatMap(groupMembers))];
 if(members.every(node=>node.groupId&&node.groupId===members[0].groupId))return;
 const groupId=nextGroupId(pages[page].nodes);
 checkpoint();for(const node of members)node.groupId=groupId;
 selectShapes(members);
}
function ungroupSelection(){
 const chosen=selectedShapes(),ids=new Set(chosen.map(node=>node.groupId).filter(Boolean));
 if(!ids.size)return;
 checkpoint();for(const node of pages[page].nodes)if(ids.has(node.groupId))delete node.groupId;
 selectShapes(chosen);
}
function deleteShape(){
 const current=pages[page],removed=new Set(selectedShapes().flatMap(node=>node.kind==='Shape Group'||mockupMiscFrames.has(node.kind)?movingShapes(node):[node]));if(!removed.size)return;
 checkpoint();
 const ids=new Set([...removed].map(node=>node.nodeId).filter(Boolean));
 current.nodes=current.nodes.filter(node=>!removed.has(node));
 for(const node of current.nodes)if(ids.has(node.containerId))delete node.containerId;
 current.edges=current.edges?.filter(edge=>!ids.has(edge.from)&&!ids.has(edge.to));
 connectionSource=null;selectShapes([]);
}

let shapeClipboard=null;
let connectionSource=null;
let spacePan=false;
let tagFilter=null;
let freehand=null;
const connectionTypes=['Line','Directional Arrow','Bidirectional Arrow','Link'];
const routingTypes=['Straight','Orthogonal','Curved','Entity-Relation'];
const nextConnection={type:'Directional Arrow',routing:'Orthogonal'};
function selectionPayload(){
 const nodes=[...new Set(selectedShapes().flatMap(movingShapes))],ids=new Set(nodes.map(node=>node.nodeId).filter(Boolean));
 const edges=(pages[page].edges||[]).filter(edge=>ids.has(edge.from)&&ids.has(edge.to));
 return {nodes,edges};
}
function copyShape(){const payload=selectionPayload();if(payload.nodes.length)shapeClipboard=structuredClone(payload);}
function cutShape(){if(!selectedShapes().length)return;copyShape();deleteShape();}
function pasteShape(){if(shapeClipboard)placeShapeCopies(shapeClipboard);}
function duplicateShape(){const payload=selectionPayload();if(payload.nodes.length)placeShapeCopies(payload);}
function placeShapeCopies(payload){
 checkpoint();
 const current=pages[page],ids=new Set(current.nodes.map(node=>node.nodeId)),newIds=new Map();
 const layerIds=new Set(diagramLayers(current).map(layer=>layer.id));
 const existingGroups=new Set(current.nodes.map(node=>node.groupId)),groupMap=new Map();
 let groupIndex=1;
 let next=1;
 const copies=payload.nodes.map(node=>{
  const copied=structuredClone(node);delete copied.seedKey;
  if(node.groupId){
   if(!groupMap.has(node.groupId)){
    while(existingGroups.has('group-'+groupIndex))groupIndex++;
    const id='group-'+groupIndex;groupMap.set(node.groupId,id);existingGroups.add(id);
   }
   copied.groupId=groupMap.get(node.groupId);
  }
  if(node.nodeId){
   while(ids.has('shape-'+next))next++;
   copied.nodeId='shape-'+next;ids.add(copied.nodeId);newIds.set(node.nodeId,copied.nodeId);
  }
  copied.x+=24;copied.y+=24;
  if(!layerIds.has(copied.layerId||'background')||!layerVisible(copied)){copied.layerId=current.activeLayer||'background';revealActiveLayer(current);}
  return copied;
 });
 for(const copied of copies){
  const parent=newIds.get(copied.containerId);
  if(parent)copied.containerId=parent;else delete copied.containerId;
 }
 if(tagFilter&&copies.some(node=>!node.tags?.includes(tagFilter)))tagFilter=null;
 current.nodes.push(...copies);
 if(payload.edges.length){current.edges??=[];current.edges.push(...payload.edges.map(edge=>({...edge,from:newIds.get(edge.from),to:newIds.get(edge.to)})));}
 selectShapes(copies);
}
const hiddenLibraries=new Set();
const toggles=new Set(['Ruler','Grid','Page View','Guides','Connection Arrows','Connection Points','Format Panel','Shapes','Tooltips']);
const main=document.querySelector('main'), canvas=$('canvas'), drawing=$('drawing');
function dialog(title,items){$('dialog').setAttribute('aria-labelledby','dialogTitle');$('dialogTitle').textContent=title;$('dialogContent').replaceChildren(...items);$('dialog').showModal();}
$('closeDialog').onclick=()=>$('dialog').close();
function property(name,value){const row=make('label');row.className='property';row.append(make('span',name));let el;
 if(Array.isArray(value)){el=make('select');value.forEach(x=>el.append(make('option',x)));}
 else{el=make('input');el.type=typeof value==='boolean'?'checkbox':typeof value==='number'?'number':/^#[0-9a-f]{6}$/i.test(value)?'color':'text';if(typeof value==='boolean')el.checked=value;else el.value=value;}
 el.setAttribute('aria-label',name);row.append(el);return row;
}
function resetView(){pan={x:0,y:0};changeZoom(1,null);}
function toggle(name){if(toggles.has(name))toggles.delete(name);else toggles.add(name);main.classList.toggle('hide-library',!toggles.has('Shapes'));main.classList.toggle('hide-inspector',!toggles.has('Format Panel'));document.querySelectorAll('.ruler').forEach(x=>x.hidden=!toggles.has('Ruler'));render();}
function insertSapUserAndClient(point){
 checkpoint();
 const current=pages[page],{nodes}=current;
 revealActiveLayer(current);
 const layerId=current.activeLayer||'background',x=point?.x??350,y=point?.y??180;
 const [user,client]=sapUserClientNodes.map(([kind,name,width,height,offset,image])=>{
  const node={kind,name,width,height,image,aspectLocked:true,x,y:y+offset,layerId,fill:'#163a32',text:{Size:12,'Word Wrap':false}};
  ensureNodeId(node,nodes);nodes.push(node);return node;
 });
 const endpoint={kind:'Waypoint',name:'',x:x+110,y:y+92.5,width:20,height:20,layerId,fill:'#163a32',fillEnabled:false,lineEnabled:false};
 ensureNodeId(endpoint,nodes);nodes.push(endpoint);
 current.edges??=[];
 const style={type:'Directional Arrow',routing:'Straight',paletteKind:sapUserClientConnector};
 current.edges.push({from:user.nodeId,to:client.nodeId,...style},{from:client.nodeId,to:endpoint.nodeId,...style});
 selectShapes([user]);
}
function insertSapSamlOidc(point){
 checkpoint();
 const current=pages[page],{nodes}=current;
 revealActiveLayer(current);
 const layerId=current.activeLayer||'background',x=point?.x??350,y=point?.y??180;
 const label={kind:sapSamlLabel,name:'SAML2/OIDC',width:72,height:16,x,y:y+84,layerId,fill:'#163a32',fillEnabled:false,lineEnabled:false};
 const terminal=(cx,cy)=>({kind:'Waypoint',name:'',x:x+cx-10,y:y+cy-10,width:20,height:20,layerId,fill:'#163a32',fillEnabled:false,lineEnabled:false});
 const start=terminal(36,0),end=terminal(120,92);
 for(const node of [start,label,end]){ensureNodeId(node,nodes);nodes.push(node);}
 current.edges??=[];
 current.edges.push(
  {from:start.nodeId,to:label.nodeId,type:'Line',routing:'Straight',paletteKind:sapSamlIncoming},
  {from:label.nodeId,to:end.nodeId,type:'Directional Arrow',routing:'Orthogonal',paletteKind:sapSamlOutgoing},
 );
 selectShapes([label]);
}
function insertSapIdpProtocols(point){
 checkpoint();
 const current=pages[page],{nodes}=current;
 revealActiveLayer(current);
 const layerId=current.activeLayer||'background',x=point?.x??350,y=point?.y??180;
 const add=(kind,name,dx,dy,width,height,style={})=>{
  const node={kind,name,x:x+dx,y:y+dy,width,height,layerId,fill:'#163a32',fillEnabled:false,lineEnabled:false,...style};
  ensureNodeId(node,nodes);nodes.push(node);return node;
 };
 const saml=add(sapSamlLabel,'SAML2/OIDC',0,20,72,16);
 const scim=add(sapScimLabel,'SCIM',100,20,38,16);
 const icon=add(sapIdpImage,'',22,60,28,28,{image:sapIdpImageData,aspectLocked:true});
 const text=add('Text',sapIdpCaption,60,54,140,40,{text:{Size:10,Alignment:'Left',Font:'Helvetica','Font Color':'#556B82','Word Wrap':false}});
 const startSaml=add('Waypoint','',26,-10,20,20),startScim=add('Waypoint','',109,-10,20,20);
 current.edges??=[];
 for(const [from,to,kind] of [[startSaml,saml,sapIdpGreen],[saml,icon,sapIdpGreen],[startScim,scim,sapIdpPurple],[scim,text,sapIdpElbow]]){
  current.edges.push({from:from.nodeId,to:to.nodeId,type:'Line',routing:paletteConnectorRouting(kind),paletteKind:kind});
 }
 selectShapes([saml]);
}
function insertSapProtocol(layout,point){
 checkpoint();
 const current=pages[page],{nodes}=current;
 revealActiveLayer(current);
 const layerId=current.activeLayer||'background',x=point?.x??350,y=point?.y??180;
 const inserted=layout.nodes.map(([dx,dy,kind,template])=>{
  const node={kind:kind||'Waypoint',name:template?.name||'',x:x+dx-(kind?0:10),y:y+dy-(kind?0:10),width:template?.width??20,height:template?.height??20,layerId,fill:'#163a32',fillEnabled:false,lineEnabled:false};
  ensureNodeId(node,nodes);nodes.push(node);return node;
 });
 current.edges??=[];
 for(const [from,to,kind] of layout.edges){
  const {type,routing}=sapConnectors.get(kind);
  current.edges.push({from:inserted[from].nodeId,to:inserted[to].nodeId,type,routing,paletteKind:kind});
 }
 selectShapes([inserted[1]]);
}
function sapProtocolPath(source,target,connector){
 const point=(node,[px,py])=>{
  const {x,y,width,height}=node,angle=(node.angle??0)*Math.PI/180;
  const dx=(px-.5)*width*(node.flipX?-1:1),dy=(py-.5)*height*(node.flipY?-1:1);
  return [x+width/2+dx*Math.cos(angle)-dy*Math.sin(angle),y+height/2+dx*Math.sin(angle)+dy*Math.cos(angle)];
 };
 const [x1,y1]=point(source,connector.ports[0]),[x2,y2]=point(target,connector.ports[1]);
 return 'M'+x1+' '+y1+(connector.routing==='Orthogonal'?'V'+y2+'H'+x2:'L'+x2+' '+y2);
}
function gcpZoneNode(cell,x,y){
 const {style,width,height}=cell;
 const color=/^#[0-9a-f]{6}$/i.test(style.fontColor)?style.fontColor:'#000000';
 return {kind:cell.kind,x,y,width,height,name:cell.text,fill:style.fillColor==='none'?'#ffffff':style.fillColor??'#ffffff',
  stroke:style.strokeColor==='none'?'#000000':style.strokeColor??'#000000',
  fillEnabled:Boolean((style.fillColor||style.shadow==='1')&&style.fillColor!=='none'),lineEnabled:Boolean(style.strokeColor&&style.strokeColor!=='none'),
  lineWidth:Number(style.strokeWidth??1),text:{Font:'Arial',Size:Number(style.fontSize??12),Alignment:style.align==='left'?'Left':'Center',
   Vertical:({top:'Top',bottom:'Bottom'})[style.verticalAlign]??'Middle',Bottom:Number(style.spacingBottom??0),Left:Number(style.spacingLeft??style.spacing??8)-8+(style.labelPosition==='right'?width:0),
   Top:Number(style.spacingTop??0),Bold:style.fontStyle==='1','Font Color':color,'Word Wrap':style.whiteSpace==='wrap'}};
}
async function insertLibraryShape(kind,point){
 const zones=gcpCellTemplates.get(kind);
 if(zones){
  checkpoint();
  const current=pages[page],{nodes}=current;
  revealActiveLayer(current);
  const roots=[],groupId=zones.cells.length>1?nextGroupId(nodes):null;
  function append(cells,x,y,parent){
   for(const cell of cells){
    const node=gcpZoneNode(cell,x+cell.x,y+cell.y);
    node.layerId=current.activeLayer||'background';
    if(parent)node.containerId=parent.nodeId;
    else{if(groupId)node.groupId=groupId;roots.push(node);}
    ensureNodeId(node,nodes);nodes.push(node);
    append(cell.children,node.x,node.y,node);
   }
  }
  append(zones.cells,point?.x??350,point?.y??180);
  selectShapes(roots);return;
 }
 const cumulus=cumulusStencils.get(kind);
 if(cumulus?.cells){
  checkpoint();
  const current=pages[page],{nodes}=current;
  revealActiveLayer(current);
  const left=point?.x??350,top=point?.y??180,groupId=nextGroupId(nodes);
  const children=cumulus.cells.map(({label,geometry:{x,y,width,height},style})=>{
   const node={kind:style.fillColor?'Rectangle':'Text',name:label,x:left+x,y:top+y,width,height,groupId,
    layerId:current.activeLayer||'background',fill:style.fillColor??'#ffffff',fillEnabled:Boolean(style.fillColor),lineEnabled:false,
    text:{Size:12,Alignment:'Center',Vertical:'Middle',Bold:style.fontStyle==='1','Font Color':style.fontColor}};
   ensureNodeId(node,nodes);nodes.push(node);return node;
  });
  selectShapes(children);return;
 }
 if(cumulus?.style?.fillColor){
  insert('Rectangle',point?.x,point?.y,{name:'',width:cumulus.width,height:cumulus.height,
   fill:cumulus.style.fillColor,fillEnabled:true,lineEnabled:false},point);return;
 }
 if(sapBrandLogos.has(kind)){
  insert(kind,point?.x,point?.y,{name:sapBrandLogos.get(kind),width:37,height:19,image:sapComponentsBtpImage,
   aspectLocked:true,text:{...sapBrandTextStyle,'Font Color':'#002A86'}},point);
  return;
 }
 const sapBrand=sapBrandText.get(kind);
 if(sapBrand){
  insert(kind,point?.x,point?.y,{kind:'Autosize Text',name:sapBrand,width:120,height:30,
   fillEnabled:false,lineEnabled:false,text:{...sapBrandTextStyle}},point);
  return;
 }
 const sapNumber=sapNumbers.get(kind);
 if(sapNumber){
  insert(kind,point?.x,point?.y,{...sapNumber,width:30,height:30,aspectLocked:true,gradient:true,gradientDirection:'East',
   lineEnabled:false,text:{Font:'Helvetica',Size:16,Bold:true,'Font Color':'#FFFFFF'}},point);
  return;
 }
 const sapArea=sapAreaShapes.get(kind);
 if(sapArea?.member){
  checkpoint();
  const current=pages[page],{nodes}=current;
  revealActiveLayer(current);
  const x=point?.x??350,y=point?.y??180,layerId=current.activeLayer||'background',groupId=nextGroupId(nodes);
  const area=sapAreaShapes.get(sapArea.member);
  const members=sapAreaStackOffsets.map(offset=>{
   const node={kind:sapArea.member,name:'',x:x+offset,y:y+offset,width:160,height:160,
    fill:area.fill,stroke:area.stroke??'#0070F2',lineWidth:1.5,pattern:area.pattern,layerId,groupId};
   ensureNodeId(node,nodes);nodes.push(node);return node;
  });
  selectShapes(members);return;
 }
 if(sapArea){
  const {width=160,height=160,fill,stroke='#0070F2',pattern}=sapArea;
  insert(kind,point?.x,point?.y,{name:'',width,height,fill,stroke,lineWidth:1.5,pattern},point);
  return;
 }
 const defaultConnector=sapDefaultConnectors.get(kind);
 if(defaultConnector&&(point||!pages[page].nodes[selected])){
  checkpoint();
  const current=pages[page],{nodes}=current;
  revealActiveLayer(current);
  const x=point?.x??350,y=point?.y??180,layerId=current.activeLayer||'background';
  const [from,to]=[[x,y],[x+defaultConnector.width,y+defaultConnector.height]].map(([cx,cy])=>{
   const node={kind:'Waypoint',name:'',x:cx-10,y:cy-10,width:20,height:20,fill:'#163a32',fillEnabled:false,lineEnabled:false,layerId};
   ensureNodeId(node,nodes);nodes.push(node);return node;
  });
  current.edges??=[];
  current.edges.push({from:from.nodeId,to:to.nodeId,type:defaultConnector.type,routing:defaultConnector.routing,paletteKind:kind});
  selectShapes([from,to]);return;
 }
 if(kind===sapComponentsBiggerBox){
  checkpoint();
  const current=pages[page],{nodes}=current;
  revealActiveLayer(current);
  const x=point?.x??350,y=point?.y??180,layerId=current.activeLayer||'background';
  const add=attributes=>{
   const node={...attributes,x:x+attributes.x,y:y+attributes.y,layerId};
   ensureNodeId(node,nodes);nodes.push(node);return node;
  };
  const [outer,...inner]=sapComponentsBiggerRects.map(([kind,name,x,y,width,height,fill,stroke])=>
   add({kind,name,x,y,width,height,fill,stroke,lineWidth:1.5}));
  inner[0].text={Alignment:'Left',Vertical:'Top',Left:2,Top:10,Font:'Arial',Size:16,Bold:true,'Font Color':'#000000'};
  const child={containerId:outer.nodeId,fill:'#EBF8FF',fillEnabled:false,lineEnabled:false};
  for(const node of inner)node.containerId=outer.nodeId;
  add({...child,kind:sapComponentsBtpIcon,name:'',x:20,y:20,width:37,height:19,image:sapComponentsBtpImage,aspectLocked:true});
  add({...child,kind:'Text',name:'BTP',x:49,y:20,width:50,height:19,
   text:{Alignment:'Left',Size:16,Font:'Arial',Bold:true,'Font Color':'#002A86','Word Wrap':false}});
  selectShapes([outer]);return;
 }
 const nestedFrame=sapComponentsFrames.get(kind);
 if(nestedFrame){
  checkpoint();
  const current=pages[page],{nodes}=current;
  revealActiveLayer(current);
  const x=point?.x??350,y=point?.y??180,layerId=current.activeLayer||'background';
  const {name,width,height,fill,stroke,heading}=nestedFrame;
  const frame={kind,name,x,y,width,height,fill,stroke,lineWidth:1.5,layerId};
  if(heading)frame.text={Alignment:'Left',Vertical:'Top',Left:12,Top:10,Font:'Arial',Size:16,Bold:true,'Font Color':'#000000'};
  const panel={kind:nestedFrame.panel,name:'',x:x+20,y:y+55,width:width-40,height:height-75,fill:'#ffffff',stroke,lineWidth:1.5,layerId};
  panel.containerId=ensureNodeId(frame,nodes);
  nodes.push(frame);
  ensureNodeId(panel,nodes);nodes.push(panel);
  selectShapes([frame]);return;
 }
 if(kind===sapComponentsBtp){
  checkpoint();
  const current=pages[page],{nodes}=current;
  revealActiveLayer(current);
  const x=point?.x??350,y=point?.y??180,layerId=current.activeLayer||'background';
  const frame={kind,name:'',x,y,width:290,height:250,fill:'#EBF8FF',stroke:'#0070F2',lineWidth:1.5,layerId};
  ensureNodeId(frame,nodes);nodes.push(frame);
  const child={fill:'#EBF8FF',fillEnabled:false,lineEnabled:false,layerId,containerId:frame.nodeId};
  const logo={...child,kind:sapComponentsBtpIcon,name:'',x:x+20,y:y+20,width:37,height:19,image:sapComponentsBtpImage,aspectLocked:true};
  const label={...child,kind:'Text',name:'BTP',x:x+49,y:y+20,width:50,height:19,
   text:{Alignment:'Left',Size:16,Font:'Arial',Bold:true,'Font Color':'#002A86','Word Wrap':false}};
  for(const node of [logo,label]){ensureNodeId(node,nodes);nodes.push(node);}
  selectShapes([frame]);return;
 }
 const solutionBox=sapComponentsSolutionBoxes.get(kind);
 if(solutionBox){
  checkpoint();
  const current=pages[page],{nodes}=current;
  revealActiveLayer(current);
  const x=point?.x??350,y=point?.y??180,layerId=current.activeLayer||'background';
  const {label,width,height,image}=solutionBox;
  const frame={kind,name:'',x,y,width:200,height:70,fill:'#ffffff',stroke:'#0070F2',lineWidth:2,layerId};
  ensureNodeId(frame,nodes);nodes.push(frame);
  const child={fill:'#ffffff',fillEnabled:false,lineEnabled:false,layerId,containerId:frame.nodeId};
  const icon={...child,kind:kind+' icon',name:'',x:x+15,y:y+(70-height)/2,width,height,image,aspectLocked:true};
  const caption={...child,kind:'Text',name:label,x:x+22+width,y:y+12,width:170-width,height:46,
   text:{Alignment:'Left',Size:16,Font:'Arial',Bold:true,'Font Color':'#000000','Word Wrap':false}};
  for(const node of [icon,caption]){ensureNodeId(node,nodes);nodes.push(node);}
  selectShapes([frame]);return;
 }
 if(kind===sapComponentsLegend){
  checkpoint();
  const current=pages[page],{nodes}=current;
  revealActiveLayer(current);
  const x=point?.x??350,y=point?.y??180,layerId=current.activeLayer||'background';
  const add=(kind,name,dx,dy,width,height,attributes={})=>{
   const node={kind,name,x:x+dx,y:y+dy,width,height,layerId,fill:'#F5F6F7',fillEnabled:false,lineEnabled:false,...attributes};
   ensureNodeId(node,nodes);nodes.push(node);return node;
  };
  const frame=add(kind,'Legend',0,0,210,130,{fillEnabled:true,text:{Alignment:'Left',Vertical:'Top',Top:5,Font:'Arial',Bold:true,'Font Color':'#000000'}});
  current.edges??=[];
  for(const row of sapComponentsLegendRows){
   const child={containerId:frame.nodeId};
   const from=add('Waypoint','',5,row-10,20,20,child),to=add('Waypoint','',70,row-10,20,20,child);
   add('Text','Description #1',84,row-10,90,20,{...child,text:{Alignment:'Left',Font:'Arial',Size:10,'Font Color':'#556B82'}});
   current.edges.push({from:from.nodeId,to:to.nodeId,type:'Directional Arrow',routing:'Straight',paletteKind:sapComponentsLegendConnector});
  }
  selectShapes([frame]);return;
 }
 if(kind===sapComponentsUserClients){
  checkpoint();
  const current=pages[page],{nodes}=current;
  revealActiveLayer(current);
  const x=point?.x??350,y=point?.y??180,layerId=current.activeLayer||'background';
  const [user,frame,client,device,title,endpoint]=sapComponentsClientNodes.map(template=>{
   const node={fill:'#163a32',fillEnabled:false,lineEnabled:false,...structuredClone(template),x:x+template.x,y:y+template.y,layerId};
   ensureNodeId(node,nodes);nodes.push(node);return node;
  });
  for(const child of [client,device,title])child.containerId=frame.nodeId;
  current.edges??=[];
  for(const [index,[from,to]] of [[user,frame],[frame,endpoint]].entries()){
   const [paletteKind]=sapComponentsUserClientEdges[index];
   current.edges.push({from:from.nodeId,to:to.nodeId,type:'Directional Arrow',routing:'Straight',paletteKind});
  }
  selectShapes([user]);return;
 }

 const sapProtocol=sapProtocolLayouts.get(kind);
 if(sapProtocol){insertSapProtocol(sapProtocol,point);return;}
 if(kind===sapIdpProtocols){insertSapIdpProtocols(point);return;}
 if(kind===sapSamlOidc){insertSapSamlOidc(point);return;}
 if(kind===sapUserAndClient){insertSapUserAndClient(point);return;}
 const relation=relationStencil(kind);
 const generalType=Object.hasOwn(attachablePaletteConnectors,kind)?attachablePaletteConnectors[kind]:null;
 if(kind==='DFD: Directional Connector'||relation||sapConnectors.has(kind)||cumulusConnectors.has(kind)||gcpPaths.has(kind)||(!point&&generalType)){
  freehand=null;
  const style=relation?{type:'Line',routing:relation.notation==='crow'?'Entity-Relation':'Straight',relation:kind}:generalType?{type:generalType,routing:paletteConnectorRouting(kind),paletteKind:kind}:{type:'Directional Arrow',routing:'Straight'};
  connectionSource={paletteConnector:true,node:pages[page].nodes[selected],style};
  render();
  drawing.querySelectorAll('.node')[selected??0]?.focus();
  return;
 }
 const clipart=libraryImageEntries.get(kind);
 if(!clipart){insert(kind,point?.x,point?.y,{},point);return;}
 if(clipart.image){
  insert(kind,point?.x,point?.y,{name:clipart.captionStyle?clipart.label:(cumulus?.label??''),image:clipart.image,width:clipart.width,height:clipart.height,aspectLocked:true,...(clipart.captionStyle?{text:{...clipart.captionStyle}}:cumulus?{text:{Size:Number(cumulus.style.fontSize),'Font Color':cumulus.style.fontColor,Alignment:'Center',Vertical:'Middle'}}:{})},point);
  return;
 }
 const destination=pages[page];
 try{
  const response=await fetch(clipart.url,{signal:AbortSignal.timeout(10000)});
  if(!response.ok)throw new Error('The image could not be loaded.');
  const blob=await response.blob();
  const image=await makeDiagramImage(blob,clipart.svg===true,clipart.preservePng===true);
  if(pages[page]!==destination)return;
  const width=clipart.width??image.width,height=clipart.height??image.height;
  const ratio=clipart.sourceSize?1:Math.max(120/Math.max(width,height),44/Math.min(width,height));
  insert(kind,point?.x,point?.y,{
   name:clipart.captionBelow?'':clipart.name,image:image.data,width:width*ratio,height:height*ratio,aspectLocked:true,
   ...(clipart.sapIcon?{fill:'#edeff0',stroke:'#d5dadd',lineWidth:1}:{}),
  },point);
 }catch{
  if(pages[page]===destination&&!$('dialog').open)dialog('Shape Library',[make('p','The image could not be loaded. Try again.')]);
 }
}
function insert(name,x=350,y=180,attributes={},dropPoint=null){
 if(aws18Arrows.has(name))attributes={width:100,height:12,name:'',fill:'#ffffff',stroke:'#545b64',lineWidth:1,fillEnabled:false,...attributes};
 const alibabaCloud=alibabaCloudStencils.get(name);
 if(alibabaCloud)attributes={width:alibabaCloud.width,height:alibabaCloud.height,name:'',aspectLocked:true,
  fill:'#ff6a00',lineEnabled:false,...attributes};
 const aws17Group=aws17GroupFrames.get(name);
 if(aws17Group){
  const {width,height,fill,stroke,lineWidth,dash}=aws17Group;
  attributes={width,height,name:'',fill:fill==='none'?'#ffffff':fill,stroke:stroke==='none'?'#000000':stroke,lineWidth,
   fillEnabled:fill!=='none',lineEnabled:stroke!=='none',pattern:dash==='none'?'Solid':'Dashed',...attributes};
 }
 if(name===aws17SpotFleet)attributes={width:200,height:230,name:'',fill:'#ffffff',stroke:'#000000',fillEnabled:false,pattern:'Dashed',lineWidth:1,...attributes};
 const vendorIcon=salesforceIcons.get(name)??aws17Stencils.get(name)??networkVectorStencils.get(name);
 if(vendorIcon)attributes={width:vendorIcon.width,height:vendorIcon.height,name:vendorIcon.label??'',...(vendorIcon.label?{text:{Size:11,Alignment:'Center','Font Color':'#000000'}}:{}),aspectLocked:vendorIcon.aspectLocked??true,
  fillEnabled:false,lineEnabled:false,data:vendorIcon.fields.map(pair=>[...pair]),...attributes};
 const salesforce=salesforceComponents.get(name);
 if(salesforce){
  const {width,height,parts}=salesforce,{fill,stroke}=parts[0];
  attributes={width,height,name:'',fill:fill==='none'?'#ffffff':fill,stroke:stroke==='none'?'#333333':stroke,
   fillEnabled:fill!=='none',lineEnabled:stroke!=='none',lineWidth:1,data:salesforceComponentFields(salesforce),...attributes};
 }
 const mockText=mockupText.get(name);
 if(mockText){
  const {width,height,label,fill,stroke,text,fields}=mockText;
  attributes={width,height,name:label,fill:fill==='none'?'#ffffff':fill,stroke:stroke==='none'?'#666666':stroke,text:{...text},lineWidth:1,fillEnabled:fill!=='none',lineEnabled:stroke!=='none',
   data:fields.map(pair=>[...pair]),...attributes};
 }
 const mockupNav=mockupNavigation.get(name);
 if(mockupNav){
  const {width,height,fill,stroke,fields}=mockupNav;
  attributes={width,height,name:'',fill,stroke,lineWidth:1,data:fields.map(pair=>[...pair]),...attributes};
 }
 const misc=mockupMisc.get(name);
 if(misc){
  const {width,height,fill,stroke,lineWidth,fields}=misc;
  attributes={width,height,name:'',fill:fill==='none'?'#ffffff':fill,stroke:stroke==='none'?'#999999':stroke,lineWidth,
   fillEnabled:fill!=='none',lineEnabled:stroke!=='none',data:fields.map(pair=>[...pair]),...attributes};
 }
 const markup=mockupMarkup.get(name);
 if(markup){
  const {width,height,fill,stroke}=markup;
  attributes={width,height,name:'',fill:fill==='none'?'#ffffff':fill,stroke:stroke==='none'?'#999999':stroke,lineWidth:markup['stroke-width'],
   fillEnabled:fill!=='none',lineEnabled:stroke!=='none',...attributes};
 }
 const graphic=mockupGraphics.get(name);
 if(graphic){
  const {width,height,fill,stroke,lineWidth,fields}=graphic;
  attributes={width,height,name:'',fill,stroke,lineWidth,data:fields.map(pair=>[...pair]),...attributes};
 }
 const form=mockupForms.get(name);
 if(form){
  const {width,height,fill,stroke,fields}=form;
  attributes={width,height,name:'',fill,stroke,lineWidth:1,data:fields.map(pair=>[...pair]),...attributes};
 }
 const container=mockupContainers.get(name);
 if(container)attributes={width:container.width,height:container.height,name:'',lineWidth:1,
  ...mockupContainerColors,data:container.fields.map(pair=>[...pair]),...attributes};
 const mockup=mockupButtons.get(name);
 if(mockup){
  const {width,height,fill,stroke,fields}=mockup;
  attributes={width,height,name:'',fill,stroke,lineWidth:1,data:fields.map(pair=>[...pair]),...attributes};
 }
 const sitemap=sitemapStencils.get(name);
 if(sitemap)attributes={width:120,height:70,name:sitemap.name,fill:sitemapColor,lineEnabled:false,
  text:{Vertical:'Top',Top:-6,'Font Color':'#ffffff',Size:12},...attributes};
 const kubernetes=kubernetesStencils.get(name);
 if(kubernetes)attributes={width:70,height:67.2,name:'',aspectLocked:true,...kubernetesColors,
  ...(kubernetes.label?{data:[['Icon label',kubernetes.label]]}:{}),...attributes};
 const newShapeGroup=name==='Shape Group'&&!Object.keys(attributes).length;
 const newProcessBar=name==='Process Bar'&&!Object.keys(attributes).length;
 if(newProcessBar)attributes={width:296,height:100,fillEnabled:false,lineEnabled:false,text:{Vertical:'Top'}};
 if(name==='Advanced Container')attributes={width:200,height:200,name:'Container',text:{'Word Wrap':false},...attributes};
 if(name==='Advanced List Item')attributes={width:60,height:26,name:'List Item',fillEnabled:false,lineEnabled:false,text:{Alignment:'Left',Vertical:'Top'},...attributes};
 if(miscPartialRectangles.has(name))attributes={width:120,height:60,name:'',fillEnabled:false,...attributes};
 if(Object.hasOwn(miscLinearShapes,name))attributes={...miscLinearShapes[name],...attributes};
 if(Object.hasOwn(generalPrimitives,name))attributes={...structuredClone(generalPrimitives[name]),...attributes};
 const iosIcon=iosIcons.get(name);
 const iosDevice=iosDevices.get(name);
 if(iosDevice)attributes={width:iosDevice.width,height:iosDevice.height,name:'',aspectLocked:true,fill:'#ffffff',stroke:'#c0c0c0',lineWidth:1,...attributes};
 const ios6Device=ios6Devices.get(name);
 if(ios6Device)attributes={width:ios6Device.width,height:ios6Device.height,name:'',aspectLocked:true,...attributes};
 const ios6Background=ios6Backgrounds.get(name);
 if(ios6Background)attributes={width:ios6Background.width,height:ios6Background.height,name:'',fill:ios6Background.fill,stroke:ios6Background.stroke,lineWidth:1,...attributes};
 const ios6ButtonBar=ios6ButtonBars.get(name);
 if(ios6ButtonBar)attributes={width:ios6ButtonBar.width*1.5,height:ios6ButtonBar.height*1.5,name:'',fill:'#ffffff',stroke:'#c4c4c4',data:ios6ButtonBarData.map(pair=>[...pair]),...attributes};
 if(name==='iOS6: Button group, horizontal')attributes={width:330,height:25,name:'',fill:'#ffffff',stroke:'#444444',data:[...ios6ButtonBarData.slice(0,4).map(pair=>[...pair]),['Selected button','2']],...attributes};
 const ios6Pin=ios6Pins.get(name);
 if(ios6Pin)attributes={width:20,height:50,name:'',fill:ios6Pin.fill,stroke:ios6Pin.stroke,aspectLocked:true,...attributes};
 const ios6MediaShape=ios6Media.get(name);
 if(ios6MediaShape)attributes={width:ios6MediaShape.width*1.5,height:ios6MediaShape.height*1.5,name:'',data:ios6MediaShape.captions.length?ios6MediaShape.captions.map(([key,value])=>[key,value]):[['Position','20']],...attributes};
 const ios6ProgressShape=ios6Progress.get(name);
 if(ios6ProgressShape)attributes={width:ios6ProgressShape.width*1.5,height:ios6ProgressShape.height*1.5,name:ios6ProgressShape.label??'',...(ios6ProgressShape.label?{text:{Vertical:'Top',Size:12,'Font Color':'#ffffff'}}:{}),...attributes};
 const screenControl=ios6ScreenControls.get(name);
 if(screenControl){
  const {width,height,fill,stroke,fields}=screenControl;
  const scale=Math.max(1.5,12/height);
  attributes={width:width*scale,height:height*scale,name:'',fill,stroke,lineWidth:1,lineEnabled:stroke!=='none',
   data:fields.map(pair=>[...pair]),...attributes};
 }
 const ios6AppBar=ios6AppBars.get(name)||ios6TopBars.get(name);
 if(ios6AppBar)attributes={width:ios6AppBar.width*1.6,height:24,name:'',opacity:ios6AppBar.opacity??100,data:ios6AppBar.captions.map(([key,value])=>[key,value]),...attributes};
 const ios6Nav=ios6Navigation.get(name)||ios6Forms.get(name)||ios6LegacyIcons.get(name)||ios6Locations.get(name)||ios6CaptionedArtwork.get(name);
 if(ios6Nav){
  const scale=Math.max(1,30/ios6Nav.height,ios6Nav.name==='Alphabet list'?1.5:1);
  attributes={width:ios6Nav.width*scale,height:ios6Nav.height*scale,name:'',data:ios6Nav.captions.map(([key,value])=>[key,value]),...attributes};
 }
 const ios6Selection=ios6Selections.get(name);
 if(ios6Selection)attributes={width:247.5,height:75,name:'',fill:'#ffffff',stroke:'#666666',...attributes};
 const ios6Dialog=ios6Dialogs.get(name);
 if(ios6Dialog)attributes={width:225,height:150,name:'',fill:'#497198',stroke:'#dddddd',data:[['Title','Something happened'],['Description',ios6Dialog.body],...ios6Dialog.buttons.map((label,i)=>['Button '+(i+1),label])],...attributes};
 const iosUtility=iosUtilityControls.get(name);
 if(iosUtility){
  const scale=Math.max(1,24/iosUtility.height);
  attributes={width:iosUtility.width*scale,height:iosUtility.height*scale,name:'',fill:iosUtility.fill,stroke:iosUtility.fill,data:iosUtility.fields.map(pair=>[...pair]),...attributes};
 }
 const iosMisc=iosMiscStencils.get(name);
 if(iosMisc){
  const {width,height,fill,stroke,lineWidth}=iosMisc;
  const scale=Math.max(1,32/Math.max(width,height));
  attributes={width:width*scale,height:height*scale,name:'',aspectLocked:true,fill,stroke,lineWidth,fillEnabled:fill!=='none',lineEnabled:stroke!=='none',...attributes};
 }
 const iosAppBar=iosAppBars.get(name);
 if(iosAppBar)attributes={width:iosAppBar.width*1.6,height:24,name:'',fill:'#ffffff',stroke:'#222222',data:iosAppBarCaptions.map(pair=>[...pair]),...attributes};
 const iosPanel=iosSearchPanels.get(name);
 if(iosPanel)attributes={width:246,height:30,name:'',fill:iosPanel.fill,lineEnabled:false,data:iosPanel.captions.map((caption,index)=>['Caption '+(index+1),caption]),...attributes};
 const iosMessage=iosMessagePanels.get(name);
 if(iosMessage)attributes={width:(iosMessage.width??164)*1.5,height:iosMessage.height*1.5,name:'',fill:iosMessage.fill,lineEnabled:false,data:iosMessage.captions.map((caption,index)=>['Caption '+(index+1),caption]),...attributes};
 const iosKeyboard=iosKeyboards.get(name)||ios6Keyboards.get(name);
 if(iosKeyboard)attributes={width:iosKeyboard.width,height:iosKeyboard.height,name:'',aspectLocked:true,...attributes};
 const iosSegmentedBar=iosSegmentedBars.get(name);
 if(iosSegmentedBar){
  const {width,height,field,captions}=iosSegmentedBar,scale=Math.max(1,24/height);
  attributes={width:width*scale,height:height*scale,name:'',fill:field?'#222222':'#ffffff',stroke:field?'#ffffff':'#0080f0',data:captions.map((caption,index)=>['Caption '+(index+1),caption]),...attributes};
 }
 const iosControl=iosControls.get(name);
 if(iosControl)attributes={width:iosControl.width,height:iosControl.height,name:iosControl.label||'',fill:iosControl.label?'#aaaaaa':'#ffffff',stroke:iosControl.position===undefined?'#000000':'#0080f0',lineWidth:1,...(iosControl.label?{text:{Vertical:'Top',Size:11,Bold:true}}:{}),...attributes};
 if(iosIcon){
  const {width,height}=iosIcon,scale=Math.max(76/Math.max(width,height),32/Math.min(width,height));
  attributes={width:width*scale,height:height*scale,name:'',aspectLocked:true,fillEnabled:false,stroke:'#0080f0',lineWidth:2,...attributes};
 }
 const entity=entityRelationShapes.get(name);
 if(entity)attributes={width:entity.width,height:entity.height,name:entity.label,text:entity.text,...attributes};
 const dfd=dataFlowShapes.get(name);
 if(dfd){
  const {width,height}=dfd;
  const aspectLocked=['Reference','Data Process / State','Multiple Process / Start State / Multi State','Stop State'].includes(dfd.name);
  attributes={width:Math.max(width,42),height:Math.max(height,32),name:'',aspectLocked,
   ...(dfd.name==='Information / Data Carrier / SOP'?{flipX:true}:{}),
   ...(dfd.name==='External Entity'?{data:[['ID','Id']]}:{}),...attributes};
 }
 const app=atlassianVectorTemplates.get(name);
 if(app?.vector){
  attributes={width:app.width,height:app.height,aspectLocked:true,name:'',fill:app.glyph||'#101214',lineEnabled:false,...attributes};
 }
 if(name===issueShape)attributes={width:200,height:50,lineWidth:1,name:'Task description',fill:'#eeeeee',stroke:'#a8adb0',text:{Size:12,Alignment:'Left',Vertical:'Top',Top:18,Left:-6,Font:'Arial','Font Color':'#172b4d'},data:structuredClone(defaultIssueData),...attributes};
 const composite=diagramComposites.get(name);
 if(composite)attributes={width:composite.width,height:sapAnnotations.has(name)||isAtlassianRemovableTag(name)||atlassianToggles.has(name)?composite.height:Math.max(28,composite.height),name:composite.name,fillEnabled:false,lineEnabled:false,...attributes};
 const extra=bootstrapExtras.get(name);
 if(extra){
  const {width,height,label,fill,stroke,color,size,align,layout}=extra;
  const scale=Math.max(1,28/Math.min(width,height));
  attributes={width:width*scale,height:height*scale,name:label,fill:fill&&fill!=='none'?fill:'#e3ddd8',fillEnabled:Boolean(fill&&fill!=='none'),
   stroke:stroke&&stroke!=='none'?stroke:'#adb5bd',lineEnabled:Boolean(stroke&&stroke!=='none'),lineWidth:layout.border,
   text:{Size:size,Alignment:align==='left'?'Left':'Center','Font Color':color||'#172b4d'},...attributes};
 }
 const atlassian=diagramPrimitive(name);
 if(atlassian){
  const {width,height,label,fill,stroke,color,size,ellipse,bold,align}=atlassian;
  const scale=isAtlassianAvatar(name)||isAtlassianBadge(name)||name===atlassianBreadcrumb||name===atlassianCheckboxOff||isAtlassianLozenge(name)||isAtlassianTag(name)?1:Math.max(1,28/Math.min(width,height));
  const text={Size:Math.max(10,size),Bold:bold,Alignment:align==='left'?'Left':'Center','Font Color':color||'#172b4d'};
  if(isAtlassianAvatar(name)||isAtlassianBadge(name))text['Word Wrap']=false;
  if(atlassian.banner){text.Left=19;text.Font='Arial';}
  if(name===atlassianBreadcrumb||atlassianStandaloneButtons.has(name)||name===atlassianCheckboxOff||isAtlassianLozenge(name)||isAtlassianTag(name))text.Font='Arial';
  if(name===atlassianCheckboxOff)text['Font Color']='#000000';
  if(atlassian.spacing)text.Left=Math.max(0,atlassian.spacing-8);
  attributes={width:width*scale,height:height*scale,name:label,fill:fill&&fill!=='none'?fill:'#163a32',fillEnabled:Boolean(fill&&fill!=='none'),stroke:stroke&&stroke!=='none'?stroke:'#7890a8',lineEnabled:Boolean(stroke&&stroke!=='none'),aspectLocked:ellipse,text,...(isAtlassianLozenge(name)?{lineWidth:2}:{}),...attributes};
 }
 if(Object.hasOwn(androidDevices,name)){
  const {width,height}=androidDevices[name];
  attributes={width,height,name:'',fill:'#ffffff',stroke:'#c0c0c0',lineWidth:1,...attributes};
 }
 const control=androidControls.get(name)||androidSectionHeaders.get(name);
 if(control){
  const {width,height,label,fill,stroke,textColor,lineWidth}=control;
  attributes={width,height,name:label,fill,lineWidth,lineEnabled:Boolean(stroke),...(stroke?{stroke}:{}),text:{Size:label?10:12,'Font Color':textColor,...(androidSectionHeaders.has(name)?{Alignment:'Left',Font:'Arial'}:{})},...attributes};
 }
 const selection=androidSelection.get(name);
 if(selection)attributes={width:165,height:50,name:selection.title,table:androidSelectionTable(selection),stroke:'#33b5e5',fillEnabled:false,text:{Size:8,'Font Color':'#33b5e5'},...attributes};
 const badge=androidBadges.get(name);
 if(badge){
  const {size}=badge;
  attributes={width:size,height:size,name:'',fill:'#2d5462',stroke:'#2f7d9a',lineWidth:1,...attributes};
 }
 const contextBar=androidBarTemplate(name);
 if(contextBar){
  const {width,height,fill,split}=contextBar;
  const text={...androidContextualText(contextBar),...(split?{Alignment:'Center',Left:0}:{})};
  attributes={width,height,name:split?(contextBar.firstLabel||'Contextual')+'\nAction':'Action',fill,lineEnabled:false,text,...attributes};
 }
 const spinner=androidSpinners.get(name);
 if(spinner)attributes={width:spinner.width,height:spinner.height,name:'Item',fill:spinner.fill||'#1a1a1a',fillEnabled:Boolean(spinner.fill),stroke:spinner.stroke,lineWidth:1,text:androidSpinnerText(spinner),...attributes};
 const androidFinal=androidFinalShapes.get(name);
 if(androidFinal){
  const {width,height,fill,stroke}=androidFinal;
  attributes={width,height,name:'',fill:fill||'#1a1a1a',fillEnabled:Boolean(fill),stroke:stroke||'#7890a8',lineEnabled:Boolean(stroke),...(androidFinal.type==='status'?{name:'12:00',lineWidth:1,text:{...androidStatusText}}:androidFinal.type==='tabs'?{name:androidTabCaptions,text:{Font:'Arial',Size:12,Bold:true}}:['field','swatch'].includes(androidFinal.type)?{lineWidth:1}:{}),...attributes};
 }
 const widget=androidWidgets.get(name);
 if(widget)attributes={...widget,name:'',stroke:'#33b5e5',lineWidth:1,lineEnabled:name==='Android: Indeterminate Progress Bar',fillEnabled:false,...attributes};
 const progress=androidProgress.get(name);
 if(progress)attributes={width:progress.width,height:progress.height,name:'',fill:'#33b5e5',stroke:'#33b5e5',lineWidth:1,fillEnabled:Boolean(progress.thumb),lineEnabled:!progress.thumb,...attributes};
 const quickscroll=androidQuickscroll.get(name);
 if(quickscroll)attributes={...quickscroll,name:'',fill:'#33b5e5',stroke:'#66d5f5',lineWidth:1,...attributes};
 const detail=androidDetailShapes.get(name);
 if(detail)attributes={lineEnabled:false,width:detail.width,height:detail.height,fill:detail.fill,stroke:'#8c9ca7',name:detail.labels.join('\n'),text:{Size:12,Font:'Arial',...(name==='Android: Quick Contact'?{}:{'Font Color':'#ffffff'}),'Word Wrap':false},...attributes};
 const stencil=libraryStencils.get(name);
 const navigation=androidNavigationStencils.get(name);
 if(navigation){
  attributes={...androidNavigationSize(navigation),fill:'#1a1a1a',stroke:'#999999',lineWidth:2,name:'',...attributes};
 }else if(stencil)attributes={width:stencil.width,height:stencil.height,lineWidth:2,name:'',...(basicStencils.has(name)||arrowStencils.has(name)||flowchartStencils.has(name)?{fill:'#ffffff',stroke:'#000000'}:{}),...attributes};
 if(Object.hasOwn(basicPartialRectangles,name))attributes={width:120,height:60,fillEnabled:false,name:'',...attributes};
 if(Object.hasOwn(advancedPrimitives,name)){
  const {width,height,aspectLocked,doubleOutline}=advancedPrimitives[name];
  attributes={width,height,aspectLocked:aspectLocked??false,name:'',...(doubleOutline?{lineWidth:1}:{}),...attributes};
 }
 const template=tableTemplate(name);
 if(template&&!attributes.table){
  const {columns,rows,width,height}=template;
  const appearance={};
  for(const key of ['fill','stroke','fillEnabled','lineWidth'])if(template[key]!==undefined)appearance[key]=template[key];
  attributes={width,height,aspectLocked:false,table:{columns,rows,cells:miscTableCells(template)},...appearance,...attributes,name:template.titleHeight?template.title||'Table':name};
 }
 if(Object.hasOwn(miscSketches,name))attributes={width:120,height:60,fill:miscSketches[name].color,lineWidth:2,name:'',...attributes};
 if(Object.hasOwn(miscConnectors,name)){
  const {width,height}=miscConnectors[name];
  attributes={width,height,name:'',...attributes};
 }
 if(Object.hasOwn(generalConnectors,name)){
  const {width,height,caption,pattern}=generalConnectors[name];
  attributes={width,height,name:caption||'',...(pattern?{pattern}:{}),...attributes};
 }
 if(Object.hasOwn(miscImages,name)){
  const {width,height,aspectLocked,caption,alignment,vertical,bold}=miscImages[name];
  const text={Alignment:alignment||'Center',Vertical:vertical||'Middle'};
  if(alignment==='Left')text.Left=46;
  if(bold)text.Bold=true;
  attributes={width,height,aspectLocked:aspectLocked??false,name:caption||'',text,...attributes};
 }
 if(Object.hasOwn(miscText,name)){
  const {transform,...template}=structuredClone(miscText[name]);
  attributes={...template,fillEnabled:false,lineEnabled:false,...attributes};
 }
 checkpoint();additionalSelection.clear();tagFilter=null;revealActiveLayer(pages[page]);
 const {nodes,activeLayer}=pages[page],layerId=activeLayer||'background';
 const node={kind:name,fill:'#163a32',...structuredClone(defaultStyle),...attributes,layerId,name:attributes.name??(Object.hasOwn(miscOutlines,name)||name==='Waypoint'?'':name),x,y};
 nodes.push(node);
 if(aws17Group?.badge){
  const [id,dx,dy,width,height]=aws17Group.badge,kind='AWS17 / Groups: '+id,badge=aws17GroupBadges.get(kind);
  const child={kind,name:'',x:x+dx,y:y+dy,width,height,fill:'#ffffff',fillEnabled:false,lineEnabled:false,
   aspectLocked:true,layerId,containerId:ensureNodeId(node,nodes),data:badge.fields.map(pair=>[...pair])};
  ensureNodeId(child,nodes);nodes.push(child);
  if(dropPoint)setShapeContainer(node,dropPoint);
  selectShapes([node]);return;
 }
 if(name===aws17SpotFleet){
  const kind='AWS17 / Compute: spot_instance',spot=aws17ComputeStencils.get(kind);
  const child={kind,name:'',x:x+20,y,width:43,height:40,fill:'#ffffff',fillEnabled:false,lineEnabled:false,
   aspectLocked:true,layerId,containerId:ensureNodeId(node,nodes),data:spot.fields.map(pair=>[...pair])};
  ensureNodeId(child,nodes);nodes.push(child);
  if(dropPoint)setShapeContainer(node,dropPoint);
  selectShapes([node]);return;
 }
 if(salesforce){
  const containerId=ensureNodeId(node,nodes);
  node.kind=name+' Frame';
  delete node.data;
  salesforce.parts.slice(1).forEach((part,index)=>{
   const {x:dx,y:dy,w:width,h:height,fill,stroke,values,align,verticalAlign,fontSize,bold,left}=part;
   const child={kind:name+' Part '+(index+1),name:values.join('\n'),x:x+dx,y:y+dy,width,height,layerId,containerId,
    fill:fill==='none'?'#ffffff':fill,stroke:stroke==='none'?'#333333':stroke,fillEnabled:fill!=='none',lineEnabled:stroke!=='none',lineWidth:1,
    text:{Font:'Arial',Size:fontSize,Bold:bold,'Font Color':'#333333',Alignment:align==='left'?'Left':align==='right'?'Right':'Center',
     Vertical:verticalAlign==='top'?'Top':'Middle',Left:align==='left'?left-6:0,'Word Wrap':true}};
   ensureNodeId(child,nodes);nodes.push(child);
  });
  if(dropPoint)setShapeContainer(node,dropPoint);
  selectShapes([node]);return;
 }
 if(mockText?.type==='bar'){
  const containerId=ensureNodeId(node,nodes),fields=new Map(node.data),width=node.width/4;
  const active=Math.min(4,Math.max(1,Math.trunc(Number(fields.get('Selected button'))||1)));
  node.kind=mockupButtonBarFrame;
  delete node.data;
  for(let i=0;i<4;i++){
   const picked=i+1===active;
   const child={kind:'Rectangle',name:fields.get('Button '+(i+1))??'',x:x+i*width,y,width,height:node.height,
    fill:picked?'#008cff':node.fill,stroke:picked?'#008cff':node.stroke,lineWidth:1,layerId,containerId,
    text:{Font:'Arial',Size:17,'Font Color':picked?'#ffffff':'#0000ff','Word Wrap':true}};
   ensureNodeId(child,nodes);nodes.push(child);
  }
  if(dropPoint)setShapeContainer(node,dropPoint);
  selectShapes([node]);return;
 }
 if(mockupNav?.type==='crumb'){
  const containerId=ensureNodeId(node,nodes),labels=node.data;
  node.kind=mockupBreadcrumbFrame;
  delete node.data;
  for(let i=0;i<7;i++){
   const separator=i%2===1,name=separator?'>':labels[i/2]?.[1]??'';
   const child={kind:mockupBreadcrumbLabel,name,x:x+Math.floor(i/2)*80+(separator?60:0),y,width:separator?20:60,height:30,
    fill:'#ffffff',fillEnabled:false,lineEnabled:false,layerId,containerId,
    text:{Font:'Arial',Size:separator?24:17,Bold:true,'Font Color':separator?'#aaaaaa':i===6?'#008cff':'#666666','Word Wrap':false}};
   ensureNodeId(child,nodes);nodes.push(child);
  }
  if(dropPoint)setShapeContainer(node,dropPoint);
  selectShapes([node]);return;
 }
 const parts=misc&&mockupMiscCompositeParts[misc.type];
 if(parts){
  const status=misc.type==='Status',containerId=ensureNodeId(node,nodes);
  node.kind=status?'Mockup Misc: Status Frame':'Mockup Misc: Revision Frame';
  const captions=node.data;
  delete node.data;
  const add=(kind,name,dx,dy,width,height,appearance)=>{
   const child={kind,name,x:x+dx,y:y+dy,width,height,layerId,containerId,fill:node.fill,stroke:node.stroke,lineWidth:1,...appearance};
   ensureNodeId(child,nodes);nodes.push(child);
  };
  parts.forEach(([dx,dy,width,height],index)=>add(status?'Mockup Misc: Status Field':'Rectangle',captions[index]?.[1]??'',dx,dy,width,height,{
   ...(status?{fill:'#ddeeff',lineEnabled:false}:{}),
   text:{Font:'Arial',Size:status?15:17,'Font Color':'#999999',...(status?{Alignment:'Left',Left:-3}:{})},
  }));
  if(status){
   add('Ellipse','',475,5,20,20,{fillEnabled:false,stroke:'#008cff'});
   add('Mockup Misc: Status Indicator','',445,20,20,10,{fillEnabled:false,stroke:'#008cff'});
  }
  if(dropPoint)setShapeContainer(node,dropPoint);
  selectShapes([node]);return;
 }
 if(newProcessBar){
  const containerId=ensureNodeId(node,nodes);
  for(let index=0;index<3;index++){
   nodes.push({kind:'Step',name:'Step '+(index+1),x:x+10+index*88,y:y+33,width:100,height:57,fill:node.fill,layerId,containerId});
  }
  if(dropPoint)setShapeContainer(node,dropPoint);
  selectShapes([node]);return;
 }
 if(newShapeGroup){
  Object.assign(node,{name:'Label',width:160,height:70});
  if(dropPoint)setShapeContainer(node,dropPoint);
  const containerId=ensureNodeId(node,nodes);
  nodes.push({kind:'Shape Group Triangle',name:'',x:x+20,y:y+20,width:20,height:30,fill:node.fill,layerId,containerId});
  selectShapes([node]);return;
 }
 if(dropPoint)setShapeContainer(node,dropPoint);
 selected=nodes.length-1;tab='Style';render();
}
function shapeLabel(node,sx,sy,preview=false){
 const cardCell=gcpZoneCells.get(node.kind);
 if(cardCell?.divider){
  const group=svg('g',{class:'shape-label',transform:'scale('+1/sx+' '+1/sy+')'});
  const fmt=node.text??{},size=fmt.Size??12,left=8+(fmt.Left??0);
  const baseline=size+(fmt.Top??0),lines=node.name.split('\n');
  for(const [i,line] of lines.entries()){
   const y=baseline+i*(size+2)+(i===lines.length-1?5:0);
   if(i===lines.length-1)group.append(svg('line',{x1:left,x2:left+70,y1:y-size,y2:y-size,stroke:'#aaaaaa'}));
   const label=svg('text',{x:left,y,fill:i===0?'#000000':fmt['Font Color'],'font-size':i===lines.length-1?Math.min(11,size):size,'font-family':fmt.Font??'Arial'});
   label.textContent=line;group.append(label);
  }
  return group;
 }
 const salesforcePart=salesforceNativeParts.get(node.kind);
 if(salesforcePart?.values.length===2){
  const [title,...description]=node.name.split('\n');
  const {width,height}=node;
  const part={...salesforcePart,x:0,y:0,w:width,h:height,values:[title,description.join('\n')]};
  return drawSalesforceComponent({width,height,parts:[part]},{fill:'none',stroke:'none'});
 }
 const callout=mockupText.get(node.kind);
 if(callout?.name==='Callout'){
  const direction=mockupCalloutDirection(callout,node.data),width=node.width??200,height=node.height??100;
  const x=direction.endsWith('W')?35:width-35,y=direction.startsWith('N')?12.75:height-12.75;
  const fmt=node.text??{};
  const label=svg('text',{class:'shape-label',transform:`translate(${160*x/width} ${64*y/height}) scale(${1/sx} ${1/sy})`,
   fill:fmt['Font Color']??'#666666','font-family':fmt.Font??'Arial','font-size':fmt.Size??17,'font-weight':fmt.Bold?700:400,
   'font-style':fmt.Italic?'italic':'normal','text-decoration':fmt.Underline?'underline':'none','text-anchor':'middle','dominant-baseline':'central'});
  label.textContent=node.name;
  return label;
 }
 const banner=atlassianBanners.get(node.kind);
 if(banner){
  const left=node.text?.Left??19;
  const label=svg('text',{class:'shape-label',transform:'translate('+(24+(8+left)/sx)+' 32) scale('+1/sx+' '+1/sy+')',fill:node.text?.['Font Color']??banner.color,'font-family':node.text?.Font==='System'?'system-ui':node.text?.Font??'Arial','font-size':node.text?.Size??12,'font-weight':node.text?.Bold?'700':'400','dominant-baseline':'central'});
  if(node.kind==='Atlassian: Banner (Warning)'&&node.name===banner.label){
   const lead=svg('tspan',{'font-weight':'700'}),link=svg('tspan',{'text-decoration':'underline'});
   lead.textContent='More information?';link.textContent='recovery process documentation';
   label.append(lead,' See the ',link,'.');
  }else label.textContent=node.name;
  return label;
 }

 const tab=androidFinalShapes.get(node.kind);
 if(tab?.type==='tabs'){
  const group=svg('g',{class:'shape-label'});
  const captions=node.name.split('\n');
  for(let i=0;i<4;i++){
   const label=svg('text',{transform:'translate('+(20+40*i)+' 32) scale('+1/sx+' '+1/sy+')',fill:node.text?.['Font Color']??(i===1&&tab.activeFill?'#ffffff':tab.labelColor),'font-size':node.text?.Size??12,'font-family':node.text?.Font??'Arial','font-weight':node.text?.Bold===false?'400':'700','text-anchor':'middle','dominant-baseline':'central'});
   label.textContent=captions[i]??'';
   group.append(label);
  }
  return group;
 }

 if(androidFinalShapes.get(node.kind)?.type==='status'){
  const text=svg('text',{class:'shape-label',x:0,y:0,transform:'translate('+(160-30/sx)+' 32) scale('+1/sx+' '+1/sy+') translate(0 1)',fill:node.text?.['Font Color']??'#ffffff','font-size':node.text?.Size??10,'font-family':node.text?.Font??'Arial','dominant-baseline':'central'});
  text.textContent=node.name||'12:00';
  return text;
 }
 const fmt=node.text||{},width=node.width??160,height=node.height??64;
 let size=fmt.Size??12;
 if(node.kind==='Misc: Note'){
  const maxWidth=Math.max(1,width-16-(fmt.Left??0)-(fmt.Right??0));
  const maxHeight=Math.max(1,height-16-(fmt.Top??0)-(fmt.Bottom??0));
  while(size>1&&node.name.split('\n').flatMap(line=>wrapLabel(line,Math.max(5,Math.floor(maxWidth/(size*.58))))).length*size*1.18>maxHeight)size--;
 }
 if(node.kind==='Autosize Title'){
  const lines=node.name.split('\n');
  const longest=Math.max(1,...lines.map(line=>line.length));
  size=Math.min(size,Math.max(1,(width-12)/(longest*.66)),Math.max(1,(height-8)/(lines.length*1.18)));
 }
 const align=fmt.Alignment||'Center',vertical=fmt.Vertical||'Middle';
 const sapLogoCaption=sapBrandLogos.has(node.kind);
 const outside=node.kind==='Left Curly Brace'?-1:node.kind==='Right Curly Brace'||node.kind===atlassianCheckboxOff||sapLogoCaption?1:0;
 const x=outside?80+outside*(width/2+(sapLogoCaption?0:node.kind===atlassianCheckboxOff?12:4)):align==='Left'?80-width/2+(androidSectionHeaders.has(node.kind)||node.kind===atlassianBreadcrumb?2:8)+(fmt.Left??0):align==='Right'?80+width/2-8-(fmt.Right??0):80+((fmt.Left??0)-(fmt.Right??0))/2;
 const y=['Vertical Container','Advanced Container'].includes(node.kind)?32-height/2+Math.min(height,40)/2+size/3:(node.kind==='Actor'||androidNavigationStencils.has(node.kind)||androidProgress.has(node.kind)||tab?.type==='swatch'||miscImages[node.kind]?.outside||libraryImageEntries.get(node.kind)?.captionBelow||networkVectorStencils.has(node.kind))?32+height/2+size:vertical==='Middle'&&['Class','Interface','Package','Lifeline','Frame'].includes(node.kind)?32-height*.31:vertical==='Top'?32-height/2+size+(fmt.Top??0):vertical==='Bottom'?32+height/2-6-(fmt.Bottom??0):32+size/3+((fmt.Top??0)-(fmt.Bottom??0))/2;
 const group=svg('g',{class:'shape-label',transform:`translate(80 32) scale(${1/sx} ${1/sy}) translate(-80 -32)`});
 const label=svg('text',{x,y,'text-anchor':outside<0?'end':outside>0?'start':{Left:'start',Right:'end',Center:'middle'}[align],'font-size':size,'font-family':fmt.Font==='System'||!fmt.Font?'system-ui':fmt.Font,'font-weight':fmt.Bold?'700':'400','font-style':fmt.Italic?'italic':'normal','text-decoration':[fmt.Underline?'underline':'',fmt.Strikethrough?'line-through':''].join(' '),direction:fmt['Writing Direction']==='Right to Left'?'rtl':'ltr'});
 if(node.kind==='ER: Weak Key Attribute'&&fmt.Underline)label.style.textDecorationStyle='dashed';
 if(fmt['Font Color'])label.style.fill=fmt['Font Color'];
 else if((basicStencils.has(node.kind)||arrowStencils.has(node.kind)||flowchartStencils.has(node.kind))&&node.fillEnabled!==false&&node.fill?.toLowerCase()==='#ffffff')label.style.fill='#000000';
 const textTransform=Object.hasOwn(miscText,node.kind)?miscText[node.kind].transform:null;
 if(textTransform)label.setAttribute('transform',`translate(${x} ${y}) ${textTransform} translate(${-x} ${-y})`);
 if(node.kind==='Horizontal Container'){
  const headerX=80-width/2+Math.min(width,40)/2;
  label.setAttribute('x',headerX);
  label.setAttribute('text-anchor','middle');
  label.setAttribute('transform',`rotate(-90 ${headerX} ${y})`);
 }
 if(diagramComposites.has(node.kind)||node.kind.endsWith(' Gateway')||node.kind.endsWith(' Event')||['Initial State','Final State','Activation','Provided Interface','Required Interface'].includes(node.kind))label.style.display='none';
 const max=outside?Infinity:Math.max(5,Math.floor((width-16-(fmt.Left??0)-(fmt.Right??0))/(size*.58)));
 const lines=miscLabelLines(node).flatMap(line=>{
  if(fmt['Word Wrap']===false)return [line];
  if((node.kind===atlassianBreadcrumb||atlassianStandaloneButtons.has(node.kind))&&line.length>max){
   const context=make('canvas').getContext('2d');
   context.font=(fmt.Bold?'bold ':'')+(fmt.Italic?'italic ':'')+size+'px '+label.getAttribute('font-family');
   if(context.measureText(line).width<=width-4-(fmt.Left??0)-(fmt.Right??0))return [line];
  }
  return wrapLabel(line,max);
 });
 if(node.kind==='Textbox'&&node.name.includes('\n')){
  const [heading,...paragraphs]=node.name.split('\n');
  const headingSize=size*2;
  let baseline=y+size;
  for(const line of wrapLabel(heading,Math.max(5,Math.floor(max/2)))){
   const part=svg('tspan',{x,y:baseline,'font-size':headingSize,'font-weight':700});
   part.textContent=line;label.append(part);baseline+=headingSize*1.18;
  }
  baseline+=size*.35;
  for(const line of paragraphs.flatMap(line=>fmt['Word Wrap']===false?[line]:wrapLabel(line,max))){
   if(!preview&&baseline>32+height/2-(fmt.Bottom??0))break;
   const part=svg('tspan',{x,y:baseline});part.textContent=line;label.append(part);
   baseline+=size*1.18;
  }
 }
 else if(node.kind==='Curved Text')group.append(curvedLabel(label,node.name,80,32,width,height));
 else if(androidDetailShapes.has(node.kind)){
  const detail=androidDetailShapes.get(node.kind),captions=node.name.split('\n');
  detail.positions.forEach(([px,py],index)=>{
   const part=svg('tspan',{x:80+(px-80)*width/160,y:32+(py-32)*height/64,'text-anchor':px===80?'middle':px>100?'end':'start'});
   if(node.kind==='Android: Quick Contact'){
    part.setAttribute('fill',index===0?'#ffffff':'#000000');
    part.setAttribute('font-weight',index===0?'700':'400');
   }
   part.textContent=captions[index]||'';label.append(part);
  });
 }
 else if(androidBarTemplate(node.kind)?.split){
  const separator=node.name.indexOf('\n');
  const captions=separator<0?[node.name,'']:[node.name.slice(0,separator),node.name.slice(separator+1).replaceAll('\n',' ')];
  captions.forEach((value,index)=>{
   const part=svg('tspan',{x,y:32+(index===0?-1:1)*height*(2/7)+size*.32});part.textContent=value;label.append(part);
  });
 }
 else if(node.kind==='Connector with Labels'){
  const [center,source='',target='']=node.name.split('\n');
  for(const [tx,ty,value] of [[80,32+size*.32,center],[80-width*.35,32-size*.6,source],[80+width*.35,32-size*.6,target]]){
   const part=svg('tspan',{x:tx,y:ty,'text-anchor':'middle'});part.textContent=value;label.append(part);
  }
 }
 else lines.forEach((line,index)=>{const part=svg('tspan',{x:node.kind==='Horizontal Container'?80-width/2+Math.min(width,40)/2:x,dy:index===0?0:size*1.18});part.textContent=line;label.append(part);});
 if(fmt['Background Color']||fmt['Border Color']){
  const length=Math.min(width,Math.max(...lines.map(line=>line.length),1)*size*.58+8);
  const left=align==='Left'?x-4:align==='Right'?x-length+4:x-length/2;
  group.append(svg('rect',{x:left,y:y-size,width:length,height:lines.length*size*1.18+4,rx:3,fill:fmt['Background Color']||'none',stroke:fmt['Border Color']||'none'}));
 }
 group.append(label);return group;
}
function wrapLabel(line,max){
 if(line.length<=max)return [line];
 const lines=[];let remaining=line;
 while(remaining.length>max){
  let cut=remaining.lastIndexOf(' ',max);if(cut<=0)cut=max;
  lines.push(remaining.slice(0,cut));remaining=remaining.slice(cut).trimStart();
 }
 lines.push(remaining);return lines;
}
function drawTable(node,style){
 const {columns,rows,cells}=node.table;
 const template=tableTemplate(node.kind);
 const titleHeight=template?.titleHeight?64*template.titleHeight/(isListShape(node.kind)?template.height+(rows-3)*(template.height-template.titleHeight)/3:template.height):0;
 const table=svg('g',{class:'diagram-table'});
 table.append(svg('rect',{width:160,height:64,...style,...(template?.frameless?{fill:'transparent',stroke:'none'}:{}),...(template?.hierarchy?{rx:8,ry:4}:{})}));
 const widths=template?.columnWidths?.map(value=>160*value/template.width)??Array(columns).fill(160/columns);
 const boundaries=[0];for(const width of widths)boundaries.push(boundaries.at(-1)+width);
 const rowOffsets=[titleHeight];
 for(let row=0;row<rows;row++){
  rowOffsets.push(template?.rowHeights?rowOffsets[row]+64*template.rowHeights[row]/template.height:titleHeight+(64-titleHeight)*(row+1)/rows);
 }
 if(template?.rowFills){
  table.style.filter='drop-shadow(2px 2px 1px #0004)';
  for(const [row,fill] of template.rowFills.entries())if(fill){
   table.append(svg('rect',{width:160,y:rowOffsets[row],height:rowOffsets[row+1]-rowOffsets[row],fill,opacity:style.opacity??1}));
  }
 }
 const line=d=>svg('path',{d,fill:'none',stroke:style.stroke,'stroke-width':style['stroke-width']});
 if(template?.dashedDivider){
  const divider=line(`M${boundaries[1]} 0V64`);divider.setAttribute('stroke-dasharray','5 4');table.append(divider);
 }
 if(template?.hierarchy)table.append(svg('rect',{x:80,y:3.2,width:72,height:57.6,rx:8,ry:4,...style}));
 if(titleHeight){
  table.append(line(`M0 ${titleHeight}H160`));
  const titleY=titleHeight*.69;
  const title=svg('text',{x:80,y:titleY,'text-anchor':'middle','font-size':template.cellWorldFontSize??titleHeight*.55,class:'table-cell-label'});
  if(template.cellWorldFontSize){
   const sx=160/(node.width??template.width),sy=64/(node.height??template.height);
   title.setAttribute('transform','translate(80 '+titleY+') scale('+sx+' '+sy+') translate(-80 '+(-titleY)+')');
  }
  title.textContent=node.name;table.append(title);
 }
 if(template?.grid!==false){
  for(let col=1;col<columns;col++)table.append(line(`M${boundaries[col]} ${titleHeight}V64`));
  for(let row=1;template?.rowLines!==false&&row<rows;row++)if(template?.keyRowCount===undefined||row===template.keyRowCount)table.append(line(`M0 ${rowOffsets[row]}H160`));
 }
 if(template?.phaseHeaderHeight){
  const y=titleHeight+64*template.phaseHeaderHeight/template.height;
  table.append(line('M'+boundaries[1]+' '+y+'H160'));
 }
 for(let index=0;index<cells.length;index++){
  if(!cells[index])continue;
  const row=Math.floor(index/columns);
  const h=rowOffsets[row+1]-rowOffsets[row];
  const col=index%columns,w=widths[col];
  const lines=cells[index].split('\n');
  const worldFont=template?.cellWorldFontSize;
  const sx=worldFont?(node.width??template.width)/160:1;
  const sy=worldFont?(node.height??template.height)/64:1;
  const size=Math.min(worldFont??template?.cellFontSize??12,h*sy*(worldFont ? .8 : .56),h*sy/(lines.length*1.35));
  const textWidth=template?.phaseHeaderHeight&&col===0?h*sy:w*sx;
  const limit=Math.max(2,Math.floor((textWidth-3)/(size*.55)));
  const leftAligned=template?.leftAlignedColumn===col||template?.textColor||template?.leftAlign||(Object.hasOwn(entityRelationTables,node.kind)&&!template?.hierarchy&&col>0);
  const x=leftAligned?boundaries[col]+(template?.cellInset===undefined?5:template.cellInset/sx):boundaries[col]+w/2,y=rowOffsets[row]+(template?.phaseHeaderHeight&&row===0&&col>0?32*template.phaseHeaderHeight/template.height:h/2)+size*.32/sy;
  const bold=template?.header&&index<columns||col===0&&index<columns*(template?.keyRowCount??0);
  const text=svg('text',{x,y:y-(lines.length-1)*size*.6/(worldFont?sy:1),'text-anchor':leftAligned?'start':'middle','font-family':template?.cellFontFamily??'system-ui','font-size':size,'font-weight':bold?'700':'400',class:'table-cell-label'});
  if(worldFont)text.setAttribute('transform','translate('+x+' '+y+') scale('+1/sx+' '+1/sy+') translate('+(-x)+' '+(-y)+')');
  if(template?.phaseHeaderHeight&&col===0){
   text.setAttribute('transform',text.getAttribute('transform')+' rotate(-90 '+x+' '+y+')');
  }
  if(template?.rowFills)text.style.fill=row===0?'#ffffff':'#000000';
  if(template?.textColor)text.style.fill=template.textColor;
  lines.forEach((line,index)=>{
   const part=svg('tspan',{x,dy:index?size*1.2:0});
   part.textContent=line.length>limit?line.slice(0,limit-1)+'…':line;text.append(part);
  });
  table.append(text);
 }
 return table;
}
function editTable(node){
 const {columns,rows,cells}=node.table;
 const isList=isListShape(node.kind);
 const form=make('div');form.className='table-cell-editor';
 const template=tableTemplate(node.kind),fields=[];
 const createField=(value,index)=>{
  const multiline=template?.multiline;
  const input=make(multiline?'textarea':'input');
  if(multiline)input.rows=3;else input.type='text';
  input.maxLength=200;input.value=value;
  input.setAttribute('aria-label','Row '+(Math.floor(index/columns)+1)+', column '+(index%columns+1));
  input.style.minWidth=0;
  return input;
 };
 form.style.display='grid';form.style.gap='4px';form.style.gridTemplateColumns='repeat('+columns+',minmax(0,1fr))';
 const refreshList=()=>{
  form.replaceChildren();
  fields.forEach((input,index)=>{
   input.setAttribute('aria-label','Item '+(index+1));
   const row=make('div');row.className='property';
   const remove=button('Remove item '+(index+1),()=>{
    fields.splice(index,1);refreshList();fields[Math.min(index,fields.length-1)]?.focus();
   });
   remove.disabled=fields.length===1;
   row.append(input,remove);form.append(row);
  });
  add.disabled=fields.length>=8;
 };
 const add=button('Add Item',()=>{
  if(fields.length>=8)return;
  fields.push(createField('',fields.length));refreshList();fields.at(-1).focus();
 });
 cells.forEach((value,index)=>fields.push(createField(value,index)));
 if(isList)refreshList();else form.append(...fields);
 const title=template?.titleHeight?property('Title',node.name):null;
 const titleInput=title?.lastChild;
 dialog(isList?'Edit List':'Edit Table',[...(title?[title]:[]),form,...(isList?[add]:[]),button('Apply',()=>{
  const update=fields.map(input=>input.value);
  if((titleInput&&titleInput.value!==node.name)||update.length!==cells.length||update.some((value,index)=>value!==cells[index])){
   checkpoint();node.table={rows:update.length/columns,columns,cells:update};
   if(isList&&update.length!==rows){
    const rowHeight=(template.height-template.titleHeight)/3;
    node.height=(node.height??template.height)*(template.titleHeight+rowHeight*update.length)/(template.titleHeight+rowHeight*rows);
   }
   if(titleInput)node.name=titleInput.value;render();
  }
  $('dialog').close();
 })]);
 fields[0]?.focus();
}
function editAndroidSelection(node){
 const {radio,title}=androidSelection.get(node.kind);
 const form=make('div');
 const fields=Array.from({length:4},(_,index)=>{
  const row=make('div');row.className='property';
  const enabled=make('input');enabled.type=radio?'radio':'checkbox';
  enabled.name='diagram-option';enabled.checked=node.table.cells[index*2+1]==='1';
  enabled.setAttribute('aria-label','Select option '+(index+1));
  const label=make('input');label.type='text';label.maxLength=200;
  label.value=node.table.cells[index*2]||'';
  label.setAttribute('aria-label','Option '+(index+1)+' label');
  row.append(enabled,label);form.append(row);return {enabled,label};
 });
 dialog('Edit '+title,[form,button('Apply',()=>{
  const cells=fields.flatMap(({enabled,label})=>[label.value,enabled.checked?'1':'0']);
  if(cells.some((value,index)=>value!==node.table.cells[index])){
   checkpoint();node.table.cells=cells;render();
  }
  $('dialog').close();
 })]);
 fields[0].label.focus();
}
function editPercentControl(node){
 const template=androidProgress.get(node.kind);
 const slider=bootstrapExtras.get(node.kind)?.layout.slider;
 const iosControl=iosControls.get(node.kind)||ios6Progress.get(node.kind);
 const defaults=template?(template.buffer===undefined?[['Progress',template.percent]]:[['Progress',template.percent],['Buffered',template.buffer]]):[['Position',iosControl?.position??(slider===undefined?50:slider*100)]];
 const fields=defaults.map(([name,fallback])=>{
  const row=property(name,progressValue(node.data,name,fallback));
  const input=row.lastChild;
  input.min=0;input.max=100;input.step=1;
  return {name,row,input,fallback};
 });
 const caption=iosControl?.label?property('Text',node.name):null;
 dialog(template?'Edit Progress':iosControl?'Edit '+iosControl.name:slider===undefined?'Edit Scroll Position':'Edit Range Position',[...(caption?[caption]:[]),...fields.map(({row})=>row),button('Apply',()=>{
  const updates=new Map(fields.map(({name,input,fallback})=>[name,progressValue([[name,input.value]],name,fallback)]));
  if(updates.has('Buffered'))updates.set('Buffered',Math.max(updates.get('Progress'),updates.get('Buffered')));
  if((caption&&caption.lastChild.value!==node.name)||fields.some(({name,fallback})=>updates.get(name)!==progressValue(node.data,name,fallback))){
   checkpoint();
   if(caption)node.name=caption.lastChild.value;
   const data=new Map(node.data);
   for(const [name,value] of updates)data.set(name,String(value));
   node.data=[...data];render();
  }
  $('dialog').close();
 })]);
 fields[0].input.focus();
}
function editDiagramComposite(node,template){
 const previous=new Map(node.data);
 const captions=template.parts.filter(part=>part[13]);
 const controls=captions.map((part,index)=>{
  const name='Caption '+(index+1);
  const value=previous.get(name)??part[4];
  const row=property(name,value);
  if(part[4].includes('\n')){
   const multiline=make('textarea');multiline.value=value;multiline.rows=3;
   row.lastChild.replaceWith(multiline);
  }
  const input=row.lastChild;input.maxLength=Math.max(200,part[4].length);
  const type=part[12],layout=part[15];
  let selection=null;
  if(type==='checkbox2'||type==='radioButton2'){
   selection=make('input');
   selection.type=type==='checkbox2'?'checkbox':'radio';
   selection.name='composite-option';
   selection.checked=(previous.get('Selected '+(index+1))??(layout?.checked?'1':'0'))==='1';
   selection.disabled=Boolean(layout?.muted);
   selection.setAttribute('aria-label','Select option '+(index+1));
   row.append(selection);
  }
  return {name,row,input,initial:part[4],selection,checked:selection?.checked};
 });
 if(!controls.length)return;
 dialog('Edit '+template.name,[...controls.map(({row})=>row),button('Apply',()=>{
  if(controls.some(({name,input,initial,selection,checked})=>input.value!==(previous.get(name)??initial)||selection?.checked!==checked)){
   checkpoint();
   for(const {name,input} of controls)previous.set(name,input.value);
   controls.forEach(({selection},index)=>{if(selection)previous.set('Selected '+(index+1),selection.checked?'1':'0');});
   node.data=[...previous];render();
  }
  $('dialog').close();
 })]);
 controls[0].input.focus();
}
function editBootstrapSelection(node,template){
 const data=new Map(node.data);
 const checked=(data.get('Selected')??(template.layout.checked?'1':'0'))==='1';
 const row=property('Selected',checked);
 const field=row.lastChild;
 dialog('Edit '+template.name,[row,button('Apply',()=>{
  if(checked!==field.checked){
   checkpoint();data.set('Selected',field.checked?'1':'0');node.data=[...data];render();
  }
  $('dialog').close();
 })]);
 field.focus();
}
function editIos6Selection(node,template){
 const values=new Map(node.data);
 const controls=Array.from({length:4},(_,index)=>{
  const number=index+1,key=template.choice+' '+number,state='Selected '+number;
  const field=property(key,values.get(key)??key),name=field.lastChild,toggle=make('input');
  toggle.type=template.type;toggle.name='ios6-choice';toggle.checked=(values.get(state)??(number===3?'1':'0'))==='1';
  toggle.setAttribute('aria-label',`Select ${key}`);field.append(toggle);
  return {field,name,toggle,key,state};
 });
 dialog('Edit '+template.name,[...controls.map(control=>control.field),button('Apply',()=>{
  const updated=new Map(values);
  for(const {name,toggle,key,state} of controls){updated.set(key,name.value);updated.set(state,toggle.checked?'1':'0');}
  checkpoint();node.data=[...updated];$('dialog').close();render();
 })]);
}
function editLabel(index){
 const node=pages[page].nodes[index];if(!node)return;
 if(salesforceComponents.has(node.kind)){editShapeData(node);return;}
 if(mockupText.get(node.kind)?.type==='bar'){editShapeData(node);return;}
 if(mockupNavigation.get(node.kind)?.fields.length){editShapeData(node);return;}
 if(mockupMisc.get(node.kind)?.fields.length){editShapeData(node);return;}
 if(mockupGraphics.get(node.kind)?.fields.length){editShapeData(node);return;}
 if(mockupForms.get(node.kind)?.fields.length){editShapeData(node);return;}
 if(mockupContainers.get(node.kind)?.fields.length){editShapeData(node);return;}
 if(mockupButtons.has(node.kind)){editShapeData(node);return;}
 if(kubernetesStencils.get(node.kind)?.label){editShapeData(node);return;}
 if(ios6Progress.has(node.kind)){editPercentControl(node);return;}
 if(ios6ScreenControls.has(node.kind)){editShapeData(node);return;}
 const ios6Selection=ios6Selections.get(node.kind);
 if(ios6Selection){editIos6Selection(node,ios6Selection);return;}
 if(ios6Media.has(node.kind)){editShapeData(node);return;}
 if(ios6ButtonBars.has(node.kind)||ios6AppBars.has(node.kind)||ios6TopBars.has(node.kind)||node.kind==='iOS6: Button group, horizontal'){editShapeData(node);return;}
 if(ios6Navigation.get(node.kind)?.captions.length||ios6LegacyIcons.get(node.kind)?.captions.length||ios6Locations.get(node.kind)?.captions.length||ios6Forms.has(node.kind)||ios6Dialogs.has(node.kind)||ios6CaptionedArtwork.has(node.kind)){editShapeData(node);return;}
 if(iosAppBars.has(node.kind)||iosSegmentedBars.has(node.kind)||iosSearchPanels.has(node.kind)||iosMessagePanels.has(node.kind)||iosUtilityControls.has(node.kind)){editShapeData(node);return;}
 if(iosControls.get(node.kind)?.position!==undefined){editPercentControl(node);return;}
 const extra=bootstrapExtras.get(node.kind);
 if(extra?.kind==='rangeInput'){editPercentControl(node);return;}
 if(extra&&['checkbox2','radioButton2','switch'].includes(extra.kind)){editBootstrapSelection(node,extra);return;}
 const composite=diagramComposites.get(node.kind);
 if(composite){editDiagramComposite(node,composite);return;}
 if(androidProgress.has(node.kind)||androidQuickscroll.has(node.kind)){editPercentControl(node);return;}
 if(node.table){
  if(androidSelection.has(node.kind))editAndroidSelection(node);else editTable(node);
  return;
 }
 const input=make('textarea');input.setAttribute('aria-label','Text');input.rows=3;input.value=node.name;
 const apply=()=>{
  if(input.value!==node.name){
   checkpoint();node.name=input.value;
   if(node.kind==='Autosize Text'||node.kind==='Text'){
    const lines=node.name.split('\n'),size=node.text?.Size??12;
    const context=make('canvas').getContext('2d');
    context.font=(node.text?.Bold?'bold ':'')+size+'px '+(node.text?.Font==='System'||!node.text?.Font?'system-ui':node.text.Font);
    node.width=Math.max(24,Math.ceil(Math.max(...lines.map(line=>context.measureText(line).width)))+16);
    node.height=Math.max(30,Math.ceil(lines.length*size*1.18)+12);
   }
   render();renderLibraries();
  }
  $('dialog').close();drawing.querySelectorAll('.node')[index]?.focus();
 };
 input.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();apply();}};
 dialog('Edit Text',[input,button('Apply',apply)]);input.focus();input.select();
}
function closestLibraryAnchor(node,target){
 if(node.kind==='Sort'){
  const width=node.width??80,height=node.height??80;
  const cx=node.x+width/2,cy=node.y+height/2;
  const dx=target.x+(target.width??160)/2-cx,dy=target.y+(target.height??64)/2-cy;
  const radians=(node.angle??0)*Math.PI/180,cos=Math.cos(radians),sin=Math.sin(radians);
  const scale=Math.abs((dx*cos+dy*sin)*2/width)+Math.abs((dy*cos-dx*sin)*2/height);
  if(scale)return [cx+dx/scale,cy+dy/scale];
 }
 if(Object.hasOwn(advancedPrimitives,node.kind)&&advancedPrimitives[node.kind].divider){
  const rx=(node.width??80)/2,ry=(node.height??80)/2;
  const cx=node.x+rx,cy=node.y+ry;
  const tx=target.x+(target.width??160)/2-cx,ty=target.y+(target.height??64)/2-cy;
  const radians=(node.angle??0)*Math.PI/180,cos=Math.cos(radians),sin=Math.sin(radians);
  const dx=tx*cos+ty*sin,dy=ty*cos-tx*sin;
  const distance=Math.hypot(dx/rx,dy/ry);
  if(distance)return [cx+tx/distance,cy+ty/distance];
 }
 if(node.kind==='Waypoint')return [node.x+(node.width??20)/2,node.y+(node.height??20)/2];
 if(node.kind==='Horizontal Backbone'||node.kind==='Vertical Backbone'){
  const width=node.width??160,height=node.height??10;
  const cx=node.x+width/2,cy=node.y+height/2;
  const dx=target.x+(target.width??160)/2-cx,dy=target.y+(target.height??64)/2-cy;
  const radians=(node.angle??0)*Math.PI/180,cos=Math.cos(radians),sin=Math.sin(radians);
  const tx=dx*cos+dy*sin,ty=dy*cos-dx*sin;
  const vertical=node.kind==='Vertical Backbone';
  const halfStroke=(node.lineWidth??4)/2;
  const clamp=(value,half)=>Math.max(-half,Math.min(half,value));
  const x=vertical?(tx<0?-halfStroke:halfStroke-1):clamp(tx,width/2);
  const y=vertical?clamp(ty,height/2):(ty<0?-halfStroke:halfStroke-1);
  return [cx+x*cos-y*sin,cy+x*sin+y*cos];
 }
 const rows=node.table?.rows;
 const template=tableTemplate(node.kind);
 const header=template?.titleHeight?template.titleHeight/template.height:0;
 const rowPorts=rows&&template?.rowPorts?Array.from({length:rows},(_,row)=>{
  const y=header+(row+.5)*(1-header)/rows;
  return [[0,y],[1,y]];
 }).flat():null;
 const listPorts=node.kind==='Advanced List Item'?[[0,.5],[1,.5]]:null;
 const basic=basicStencils.get(node.kind);
 const arrow=arrowStencils.get(node.kind);
 const flowchart=flowchartStencils.get(node.kind);
 const points=gcpZoneCells.get(node.kind)?.points??rowPorts??listPorts??(flowchart?flowchartPorts[flowchart.name]:null)??(basic?basicPorts[basic.name]:null)??(arrow?arrowPorts[arrow.name]:null)??(Object.hasOwn(advancedPrimitives,node.kind)?advancedPrimitives[node.kind].ports:null)??(sitemapStencils.has(node.kind)?sitemapAnchors:kubernetesStencils.has(node.kind)?kubernetesAnchors:salesforceIcons.get(node.kind)?.points??alibabaCloudStencils.get(node.kind)?.points??aws17Stencils.get(node.kind)?.points??networkVectorStencils.get(node.kind)?.points??libraryImageEntries.get(node.kind)?.points);
 if(!points?.length)return null;
 const width=node.width??160,height=node.height??64;
 const cx=node.x+width/2,cy=node.y+height/2;
 const tx=target.x+(target.width??160)/2,ty=target.y+(target.height??64)/2;
 const angle=(node.angle??0)*Math.PI/180,cos=Math.cos(angle),sin=Math.sin(angle);
 let nearest=null,distance=Infinity;
 for(const [u,v] of points){
  const dx=(u-.5)*width*(node.flipX?-1:1),dy=(v-.5)*height*(node.flipY?-1:1);
  const x=cx+dx*cos-dy*sin,y=cy+dx*sin+dy*cos;
  const next=(x-tx)**2+(y-ty)**2;
  if(next<distance){distance=next;nearest=[x,y];}
 }
 return nearest.map(value=>Math.round(value*10000)/10000);
}
function flexArrowPath(x1,y1,x2,y2,heads){
 const dx=x2-x1,dy=y2-y1,length=Math.hypot(dx,dy);
 if(!length)return 'M'+x1+' '+y1;
 const ux=dx/length,uy=dy/length;
 const head=Math.min(19,length/(heads+1));
 const point=(along,across)=>[x1+ux*along-uy*across,y1+uy*along+ux*across].join(' ');
 const start=heads===2?[[0,0],[head,-15],[head,-5]]:[[0,-5]];
 const end=heads===2?[[head,5],[head,15]]:[[0,5]];
 const outline=[...start,[length-head,-5],[length-head,-15],[length,0],[length-head,15],[length-head,5],...end];
 return 'M'+outline.map(([along,across])=>point(along,across)).join('L')+'Z';
}
function taperedArrow(segment){
 const [x,y,tx,ty]=segment.slice(1).split(/[ L]+/).map(Number);
 const length=Math.hypot(tx-x,ty-y);
 if(!length)return segment;
 const ux=(tx-x)/length,uy=(ty-y)/length;
 const head=Math.min(8,length/2),neck=length-head;
 const point=(along,side)=>[x+ux*along-uy*side,y+uy*along+ux*side].join(' ');
 return 'M'+[[0,-6],[neck,-1],[neck,-4],[length,0],[neck,4],[neck,1],[0,6]].map(([along,side])=>point(along,side)).join('L')+'Z';
}
function linkRails(segment){
 const [x1,y1,x2,y2]=segment.slice(1).split(/[ L]+/).map(Number);
 const dx=x2-x1,dy=y2-y1,length=Math.hypot(dx,dy);
 if(!length)return segment;
 const offsetX=-2*dy/length,offsetY=2*dx/length;
 return [-1,1].map(side=>'M'+(x1+side*offsetX)+' '+(y1+side*offsetY)+'L'+(x2+side*offsetX)+' '+(y2+side*offsetY)).join('');
}
function isometricRoute(x1,y1,x2,y2,vertical,sx=1,sy=1){
 const slope=Math.tan(Math.PI/6);
 const dx=x2-x1,dy=y2-y1;
 const ax=(dx-dy/slope)/4, bx=(dx+dy/slope)/4;
 const bend=vertical?[x1+bx,y1+bx*slope]:[x1+ax,y1-ax*slope];
 const mid=[x1+dx/2,y1+dy/2];
 const last=vertical?[mid[0]+ax,mid[1]-ax*slope]:[mid[0]+bx,mid[1]+bx*slope];
 return 'M'+[[x1,y1],bend,mid,last,[x2,y2]].map(([x,y])=>(x*sx)+' '+(y*sy)).join('L');
}
function connectorPath(source,target,routing,paletteKind){
 const sap=sapConnectors.get(paletteKind);
 if(sap?.ports)return sapProtocolPath(source,target,sap);
 const sw=source.width??160,tw=target.width??160,sh=source.height??64,th=target.height??64;
 const dx=target.x+tw/2-source.x-sw/2,dy=target.y+th/2-source.y-sh/2;
 const horizontal=paletteKind==='Horizontal Elbow'||(paletteKind!=='Vertical Elbow'&&Math.abs(dx)>=Math.abs(dy));
 const start=closestLibraryAnchor(source,target),end=closestLibraryAnchor(target,source);
 if(!horizontal){
  const forward=dy>=0;
  const [x1,y1]=start??[source.x+sw/2,source.y+(forward?sh:0)];
  const [x2,y2]=end??[target.x+tw/2,target.y+(forward?0:th)];
  const from=`M${x1} ${y1}`,mid=(y1+y2)/2;
  if(paletteKind==='Isometric Edge 1'||paletteKind==='Isometric Edge 2')return isometricRoute(x1,y1,x2,y2,paletteKind==='Isometric Edge 2');
  if(paletteKind==='Curve')return from+'C'+x2+' '+y1+' '+x1+' '+y2+' '+x2+' '+y2;
  if(paletteKind==='Vertical Elbow')return from+'V'+mid+'H'+x2+'V'+y2;
  if(routing==='Straight')return `${from}L${x2} ${y2}`;
  if(routing==='Curved')return `${from}C${x1} ${mid} ${x2} ${mid} ${x2} ${y2}`;
  if(routing==='Entity-Relation'){const lead=Math.min(30,Math.abs(y2-y1)/3)*(forward?1:-1);return `${from}V${y1+lead}L${x2} ${y2-lead}V${y2}`;}
  return `${from}V${mid}H${x2}V${y2}`;
 }
 const forward=dx>=0;
 const [x1,y1]=start??[source.x+(forward?sw:0),source.y+sh/2];
 const [x2,y2]=end??[target.x+(forward?0:tw),target.y+th/2];
 const from=`M${x1} ${y1}`;
 if(paletteKind==='Isometric Edge 1'||paletteKind==='Isometric Edge 2')return isometricRoute(x1,y1,x2,y2,paletteKind==='Isometric Edge 2');
  if(paletteKind==='Curve')return from+'C'+x2+' '+y1+' '+x1+' '+y2+' '+x2+' '+y2;
 if(paletteKind==='Horizontal Elbow')return from+'H'+((x1+x2)/2)+'V'+y2+'H'+x2;
 if(routing==='Straight')return `${from}L${x2} ${y2}`;
 const midpoint=(x1+x2)/2;
 if(routing==='Curved')return `${from}C${midpoint} ${y1} ${midpoint} ${y2} ${x2} ${y2}`;
 if(routing==='Entity-Relation'){
  const lead=Math.min(30,Math.abs(x2-x1)/3)*(forward?1:-1);
  return `${from}H${x1+lead}L${x2-lead} ${y2}H${x2}`;
 }
 return `${from}H${midpoint}V${y2}H${x2}`;
}
function updateViewport(){
 canvas.setAttribute('viewBox',[pan.x,pan.y,900/zoom,650/zoom].join(' '));
 const grid=canvas.querySelector(':scope > rect');
 const settings=pages[page],size=settings.gridSize??20,large=size*5;
 const minor=$('minor'),major=$('major');
 for(const [pattern,interval] of [[minor,size],[major,large]]){
  pattern.setAttribute('width',interval);pattern.setAttribute('height',interval);
  pattern.querySelector('path').setAttribute('d',`M${interval} 0H0V${interval}`);
 }
 const largerTile=major.querySelector('rect');largerTile.setAttribute('width',large);largerTile.setAttribute('height',large);
 minor.querySelector('path').style.stroke=settings.gridColor||'';
 major.querySelector('path').style.stroke=settings.gridColor||'';
 major.querySelector('path').style.strokeOpacity=settings.gridColor?'0.8':'';
 minor.querySelector('path').style.strokeOpacity=settings.gridColor?'0.38':'';
 canvas.parentElement.style.backgroundColor=settings.background||'';
 let backdrop=$('page-background-image');
 if(settings.backgroundImage){
  if(!backdrop){backdrop=svg('image',{id:'page-background-image','pointer-events':'none'});canvas.insertBefore(backdrop,grid);}
  for(const [key,value] of Object.entries({...pageBox(),href:settings.backgroundImage,preserveAspectRatio:'xMidYMid meet'}))backdrop.setAttribute(key,value);
 }else backdrop?.remove();


 for(const [key,value] of Object.entries({x:pan.x-900/zoom,y:pan.y-650/zoom,width:2700/zoom,height:1950/zoom}))grid.setAttribute(key,value);
 grid.style.visibility=toggles.has('Grid')?'visible':'hidden';
 updateRulers();
}
function updateRulers(){
 const matrix=canvas.getScreenCTM();
 if(!matrix||!matrix.a||!matrix.d)return;
 for(const [selector,horizontal,scale,origin] of [['.ruler.top',true,matrix.a,matrix.e],['.ruler.left',false,matrix.d,matrix.f]]){
  const ruler=document.querySelector(selector);
  const bounds=ruler.getBoundingClientRect(),start=horizontal?bounds.left:bounds.top,length=horizontal?bounds.width:bounds.height;
  const unit=70/Math.abs(scale),power=10**Math.floor(Math.log10(unit));
  const step=[1,2,5,10].find(size=>size*power>=unit)*power;
  const first=Math.ceil((start-origin)/scale/step)*step;
  const ticks=[];
  for(let value=first;value*scale+origin<=start+length;value+=step){
   const tick=make('span',String(Math.round(value*100)/100));
   const offset=value*scale+origin-start;
   Object.assign(tick.style,{position:'absolute',left:horizontal?offset+'px':'2px',top:horizontal?'3px':offset+'px'});
   ticks.push(tick);
  }
  ruler.replaceChildren(...ticks);
 }
}
function zoomFromAnchor(view,anchor,oldZoom,newZoom){
 const ratio=oldZoom/newZoom;
 return {x:anchor.x-(anchor.x-view.x)*ratio,y:anchor.y-(anchor.y-view.y)*ratio};
}
function alignmentAnchors(node,x=node.x,y=node.y){
 const width=node.width??160,height=node.height??64,angle=(node.angle??0)*Math.PI/180;
 const radiusX=(Math.abs(Math.cos(angle))*width+Math.abs(Math.sin(angle))*height)/2;
 const radiusY=(Math.abs(Math.sin(angle))*width+Math.abs(Math.cos(angle))*height)/2;
 const cx=x+width/2,cy=y+height/2;
 return {x:[cx-radiusX,cx,cx+radiusX],y:[cy-radiusY,cy,cy+radiusY]};
}
function nearestAlignment(moving,targets,threshold){
 let best=null;
 for(const target of targets)for(const candidate of moving){
  const offset=target-candidate;
  if(Math.abs(offset)<=threshold&&(!best||Math.abs(offset)<Math.abs(best.offset)))best={target,offset};
 }
 return best;
}
function snapShape(state,x,y){
 if(!toggles.has('Guides'))return {x,y};
 const matrix=canvas.getScreenCTM();if(!matrix?.a||!matrix.d)return {x,y};
 const moving=alignmentAnchors(state.shape,x,y);
 const peers=pages[page].nodes.filter(node=>node!==state.shape&&(!state.shape.groupId||node.groupId!==state.shape.groupId)&&shapeVisible(node)).map(node=>alignmentAnchors(node));
 const horizontal=nearestAlignment(moving.x,peers.flatMap(peer=>peer.x),5/Math.abs(matrix.a));
 const vertical=nearestAlignment(moving.y,peers.flatMap(peer=>peer.y),5/Math.abs(matrix.d));
 return {x:x+(horizontal?.offset??0),y:y+(vertical?.offset??0),guideX:horizontal?.target,guideY:vertical?.target};
}
function drawAlignmentGuides(){
 if(drag?.mode!=='shape')return;
 const stroke={class:'alignment-guide',stroke:'#22c55e','stroke-width':1,'stroke-dasharray':'5 4','vector-effect':'non-scaling-stroke','pointer-events':'none'};
 if(drag.guideX!==undefined)drawing.append(svg('line',{x1:drag.guideX,x2:drag.guideX,y1:pan.y-650/zoom,y2:pan.y+1300/zoom,...stroke}));
 if(drag.guideY!==undefined)drawing.append(svg('line',{x1:pan.x-900/zoom,x2:pan.x+1800/zoom,y1:drag.guideY,y2:drag.guideY,...stroke}));
}
const backgroundLayer={id:'background',name:'Background',visible:true};
function diagramLayers(documentPage){return documentPage.layers||[backgroundLayer];}
function revealActiveLayer(current){
 const active=current.layers?.find(layer=>layer.id===(current.activeLayer||'background'));
 if(active)active.visible=true;
}
function layerVisible(item,documentPage=pages[page]){
 return diagramLayers(documentPage).find(layer=>layer.id===(item.layerId||'background'))?.visible!==false;
}
function shapeVisible(node,documentPage=pages[page]){
 return layerVisible(node,documentPage)&&(!tagFilter||node.tags?.includes(tagFilter));
}
function render(){const {nodes,seed,edges=[],strokes=[]}=pages[page];updateViewport();drawing.replaceChildren();$('connect-shapes')?.setAttribute('aria-pressed',String(Boolean(connectionSource)));canvas.classList.toggle('connecting',Boolean(connectionSource));
 $('freehand-tool')?.setAttribute('aria-pressed',String(Boolean(freehand)));
 canvas.style.cursor=drag?.mode==='pan'?'grabbing':spacePan?'grab':freehand?'crosshair':'';
 if(toggles.has('Page View'))drawing.append(svg('rect',{class:'page-guide',...pageBox(),rx:8,fill:'none',stroke:'#51667b','stroke-dasharray':'6 6'}));
 const byId=new Map(nodes.filter(node=>node.nodeId).map(node=>[node.nodeId,node]));
 const links=edges.map(edge=>[byId.get(edge.from),byId.get(edge.to),edge]);
 const legendSamples=[];
 if(seed){
  const bySeed=new Map(nodes.filter(node=>node.seedKey).map(node=>[node.seedKey,node]));
  links.unshift([bySeed.get('gateway'),bySeed.get('service')],[bySeed.get('service'),bySeed.get('database')]);
 }
 for(const [source,target,edge={}] of links){
  if(!source||!target||!shapeVisible(source)||!shapeVisible(target))continue;
  const type=edge.type||'Directional Arrow',routing=edge.routing||'Orthogonal';
  const attributes={class:'diagram-connector',d:connectorPath(source,target,routing,edge.paletteKind),fill:'none',stroke:'#8da4b9','stroke-width':2};
  if(type==='Directional Arrow'||type==='Bidirectional Arrow')attributes['marker-end']='url(#arrow)';
  if(type==='Bidirectional Arrow')attributes['marker-start']='url(#arrow)';
  if(type==='Link')attributes['stroke-dasharray']='6 4';
  const sap=sapConnectors.get(edge.paletteKind)??cumulusConnectors.get(edge.paletteKind)??gcpPaths.get(edge.paletteKind);
  if(sap)styleSapConnector(attributes,sap,drawing);
  const aws18Arrow=aws18Arrows.get(edge.paletteKind);
  if(aws18Arrow){attributes.stroke='#545b64';attributes['stroke-width']=1;styleAws18Arrow(attributes,aws18Arrow,drawing);}
  if(edge.paletteKind==='Dashed Line'){
   attributes['stroke-width']=1;
   attributes['stroke-dasharray']='3 3';
  }
  if(edge.paletteKind==='Dotted Line')attributes['stroke-dasharray']='2 6';
  if(edge.paletteKind==='Line')attributes['stroke-width']=1;
  const flex=Object.hasOwn(generalConnectors,edge.paletteKind)?generalConnectors[edge.paletteKind]:null;
  if(flex?.flex){
   const endpoints=attributes.d.slice(1).split(/[ L]+/).map(Number);
   attributes.d=flexArrowPath(...endpoints,flex.heads);
   attributes.fill='var(--sub)';
   attributes['stroke-width']=1;
  }
  if(edge.paletteKind==='Tapered Arrow'){
   attributes.d=taperedArrow(attributes.d);
   attributes.fill='var(--sub)';
   attributes['stroke-width']=1;
  }
  if(edge.paletteKind==='Filled Edge')attributes['stroke-width']=10;
  if(edge.paletteKind==='Link Connector'){
   attributes.d=linkRails(attributes.d);
   attributes['stroke-width']=1;
  }
  const path=svg('path',attributes);
  const relation=relationStencil(edge.relation);
  if(relation)decorateRelationEdge(drawing,path,relation);
  if(edge.from&&edge.to){
   path.setAttribute('role','button');
   path.setAttribute('tabindex','0');
   path.setAttribute('aria-label','Edit connector endpoints');
   path.style.cursor='pointer';
   const edit=event=>{event.preventDefault();event.stopPropagation();editConnectorEndpoints(edge);};
   path.onclick=edit;
   path.onkeydown=event=>{if(event.key==='Enter'||event.key===' ')edit(event);};
  }
  if(edge.paletteKind===sapComponentsLegendConnector)legendSamples.push(path);else drawing.append(path);
  if(edge.paletteKind==='Filled Edge')drawing.append(svg('path',{d:attributes.d,fill:'none',stroke:'#ffffff','stroke-width':8,'pointer-events':'none'}));
  drawGeneralConnectorDetails(path,edge);
  drawRelationBadge(drawing,path,relation,edge.labels?.[0]);
 }
 const eraseTargets=[];
 for(const [index,stroke] of strokes.entries()){
  if(tagFilter||!layerVisible(stroke))continue;
  const d='M'+stroke.points.map(point=>point.join(' ')).join('L');
  const outline={'stroke-linecap':'round','stroke-linejoin':'round',fill:'none'};
  drawing.append(svg('path',{class:'freehand-stroke',d,...outline,stroke:stroke.color,'stroke-width':stroke.width,'stroke-opacity':stroke.opacity/100,'pointer-events':'none'}));
  if(!freehand?.erase)continue;
  const target=svg('path',{class:'freehand-erase-target',d,...outline,stroke:'transparent','stroke-width':Math.max(18,stroke.width*zoom+8),'vector-effect':'non-scaling-stroke','pointer-events':'stroke'});
  target.onpointerdown=event=>{
   if(event.button!==0||event.altKey)return;
   event.preventDefault();event.stopPropagation();checkpoint();strokes.splice(index,1);render();
  };
  eraseTargets.push(target);
 }
 nodes.forEach((n,i)=>{
 if(!shapeVisible(n))return;
 const sx=(n.width??160)/160*(n.flipX?-1:1),sy=(n.height??64)/64*(n.flipY?-1:1);
 const cx=(n.width??160)/2,cy=(n.height??64)/2;
 const transform=`translate(${n.x+cx} ${n.y+cy}) rotate(${n.angle??0}) scale(${sx} ${sy}) translate(-80 -32)`;
 const g=svg('g',{class:'node',transform,tabindex:0,role:'button','aria-label':n.name||n.kind,'aria-pressed':String(selected===i||additionalSelection.has(n))});
 let fill=n.fill;
 if(n.gradient&&n.fillEnabled!==false){
  const directions={South:[0,0,0,1],North:[0,1,0,0],East:[0,0,1,0],West:[1,0,0,0]};
  const [x1,y1,x2,y2]=directions[n.gradientDirection||'South'];
  const id='shape-gradient-'+i;
  const gradient=svg('linearGradient',{id,x1,y1,x2,y2});
  gradient.append(svg('stop',{offset:0,'stop-color':n.fill}),svg('stop',{offset:1,'stop-color':n.gradientColor||'#0b1220'}));
  const defs=svg('defs',{});defs.append(gradient);g.append(defs);fill='url(#'+id+')';
 }
 const dash={Dashed:'8 5',Dotted:'2 4','Dash-Dot':'9 4 2 4'};
 const sapArea=sapAreaShapes.get(n.kind);
 const strokeDash=n.pattern===sapArea?.pattern&&sapArea?.dash?sapArea.dash:dash[n.pattern]||'none';
 const style={fill:n.fillEnabled===false?'none':fill,stroke:n.lineEnabled===false?'none':(n.stroke||'#7890a8'),'stroke-width':n.lineWidth??1.5,'stroke-dasharray':strokeDash,opacity:(n.opacity??100)/100};
 if(n.tooltip&&toggles.has('Tooltips')){const tip=svg('title',{});tip.textContent=n.tooltip;g.append(tip);}
 const outline=geometry(n.kind,style,n.chamfer,n.data,{width:n.width??160,height:n.height??64});
 const scrollThumb=outline?.querySelector('[data-scroll-travel]');
 if(scrollThumb&&!n.locked&&Number(scrollThumb.dataset.scrollTravel)>0){
  scrollThumb.style.cursor=mockupNavigation.get(n.kind).height===200?'ns-resize':'ew-resize';
  scrollThumb.onpointerdown=e=>beginMockupScroll(e,n,scrollThumb);
 }
 if(n.image){
  const asset=libraryImageEntries.get(n.kind);
  if(asset?.sapIcon){
   const width=n.width,height=n.height;
   const icon=drawSapIcon(n.image,width,height,{...style,fill:n.fillEnabled===false?'none':n.fill,gradientColor:n.gradientColor});
   icon.setAttribute('transform','scale('+160/width+' '+64/height+')');g.append(icon);
  }
  else g.append(svg('image',{width:160,height:64,href:n.image,preserveAspectRatio:'none',opacity:(n.opacity??100)/100}));
  if(n.name&&(sapBrandLogos.has(n.kind)||cumulusStencils.has(n.kind)||asset?.captionBelow&&(asset.alwaysCaption||n.name!==asset.name)))g.append(shapeLabel(n,sx,sy));
 }else if(n.table)g.append(androidSelection.has(n.kind)?drawAndroidSelection(n,style):drawTable(n,style));else g.append(outline,shapeLabel(n,sx,sy));
 if(additionalSelection.has(n))g.append(svg('rect',{class:'selection-handles',x:-5,y:-5,width:170,height:74,fill:'none',stroke:'#22c55e','stroke-dasharray':'5 3','pointer-events':'none'}));
 if(i===selected){
  const frame=svg('g',{class:'selection-handles'});
  frame.append(svg('rect',{x:-5,y:-5,width:170,height:74,fill:'none',stroke:'#22c55e','stroke-dasharray':'5 3','pointer-events':'none'}));
  for(const [cx,cy,hx,hy] of (['Autosize Text','Waypoint'].includes(n.kind)?[]:[[-5,-5,-1,-1],[80,-5,0,-1],[165,-5,1,-1],[-5,32,-1,0],[165,32,1,0],[-5,69,-1,1],[80,69,0,1],[165,69,1,1]])){
   const handle=svg('circle',{cx,cy,r:5,fill:'#22c55e',stroke:'#0b1220',class:'resize-handle','data-edge':hx+','+hy});
   handle.style.cursor=hx&&hy?(hx===hy?'nwse-resize':'nesw-resize'):hx?'ew-resize':'ns-resize';
   handle.onpointerdown=e=>beginTransform(e,n,'resize',hx*(n.flipX?-1:1),hy*(n.flipY?-1:1));
   frame.append(handle);
  }
  if(n.kind!=='Waypoint'&&n.kind!=='Advanced List Item'){
  frame.append(svg('path',{d:'M80 -5V-22',stroke:'#22c55e','pointer-events':'none'}));
  const rotate=svg('circle',{cx:80,cy:-25,r:5,fill:'#22c55e',class:'rotate-handle'});
  rotate.style.cursor='grab';rotate.onpointerdown=e=>beginTransform(e,n,'rotate');
  frame.append(rotate);
  }
  if(n.kind==='Card'){
   const handle=svg('path',{d:`M${n.chamfer??Math.min(160,4800/(n.width??80))} 6l5 5-5 5-5-5Z`,fill:'#d4af37',class:'chamfer-handle'});
   handle.style.cursor=n.locked?'not-allowed':'ew-resize';
   handle.onpointerdown=e=>beginTransform(e,n,'chamfer');frame.append(handle);
  }
  g.append(frame);
 }

 const selectedBar=nodes[selected];
 const insideSelectedBar=selectedBar?.kind===mockupButtonBarFrame&&selectedBar.nodeId===n.containerId;
 if(toggles.has('Connection Arrows')&&!insideSelectedBar){const arrows=svg('g',{class:'hover-arrows',fill:'#22c55e'});for(const d of ['M75 -14l5 -8 5 8Z','M75 79l5 8 5 -8Z','M-14 27l-8 5 8 5Z','M174 27l8 5-8 5Z'])arrows.append(svg('path',{d}));g.append(arrows);}
 g.onpointerdown=e=>{
  if(e.button!==0||e.altKey||e.ctrlKey||e.metaKey||n.locked||connectionSource||freehand||spacePan)return;
  const origin=canvasPoint(e);
  if(origin)drag={mode:'shape',id:e.pointerId,shape:n,index:i,origin,x:n.x,y:n.y,startX:e.clientX,startY:e.clientY};
 };
 const choose=(extend=false)=>{
  if(connectionSource){connectTo(n);return;}
  const members=groupMembers(n).filter(node=>node!==n).concat(n);
  if(!extend){selectShapes(members);return;}
  const group=selectedShapes();selectShapes(group.includes(n)?group.filter(node=>!members.includes(node)):[...new Set([...group,...members])]);
 };g.onclick=e=>{
  e.stopPropagation();
  if(e.altKey&&n.containerId&&!freehand&&!connectionSource){
   const parent=nodes.find(node=>node.nodeId===n.containerId&&mockupMiscFrames.has(node.kind));
   if(parent){selectShapes([parent]);return;}
  }
  if((e.ctrlKey||e.metaKey)&&n.link&&!freehand&&!connectionSource){openShapeLink(n);return;}
  if(!freehand&&(connectionSource||selected!==i||e.shiftKey||additionalSelection.size))choose(e.shiftKey);
 };g.ondblclick=e=>{e.stopPropagation();editLabel(i);};g.onkeydown=e=>{
  const movement={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(movement&&!n.locked){
   e.preventDefault();checkpoint();const step=e.shiftKey?10:1;
   const members=groupMembers(n);for(const member of movingShapes(n))if(!member.locked){member.x+=movement[0]*step;member.y+=movement[1]*step;}
   selectShapes(members.filter(member=>member!==n).concat(n));drawing.querySelectorAll('.node')[i]?.focus();return;
  }
  if(e.key==='F2'){e.preventDefault();editLabel(i);return;}if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(e.shiftKey);drawing.querySelectorAll('.node')[i]?.focus();}};drawing.append(g);});
 drawing.append(...legendSamples,...eraseTargets);drawAlignmentGuides();
 renderInspector();
}
let styleClipboard=null,defaultStyle={};
function extractShapeStyle(node){
 const result={};
 for(const key of ['fill','stroke','gradientColor'])if(typeof node[key]==='string'&&/^#[0-9a-f]{6}$/i.test(node[key]))result[key]=node[key];
 for(const key of ['fillEnabled','lineEnabled','gradient'])if(typeof node[key]==='boolean')result[key]=node[key];
 for(const [key,limit] of [['lineWidth',100],['opacity',100]])if(Number.isFinite(node[key])&&node[key]>=0&&node[key]<=limit)result[key]=node[key];
 if(['South','North','East','West'].includes(node.gradientDirection))result.gradientDirection=node.gradientDirection;
 if(['Solid','Dashed','Dotted','Dash-Dot'].includes(node.pattern))result.pattern=node.pattern;
 return result;
}
function applyShapeStyle(node,style){
 for(const key of Object.keys(extractShapeStyle(node)))delete node[key];
 Object.assign(node,{fill:'#163a32'},style);
}
function shapeLink(value){
 if(typeof value!=='string'||value.length>2048)return null;
 try{
  const link=new URL(value);
  return ['http:','https:'].includes(link.protocol)&&!link.username&&!link.password?link.href:null;
 }catch{return null;}
}
function openShapeLink(node){
 const url=shapeLink(node.link);
 if(url)window.open(url,'_blank','noopener,noreferrer');
}
function mockupButtonBarButtons(node){
 if(node.kind!==mockupButtonBarFrame||!node.nodeId)return [];
 return pages[page].nodes.filter(child=>child.containerId===node.nodeId).sort((a,b)=>a.x-b.x);
}
function layoutMockupButtonBar(node,buttons){
 if(!buttons.length)return;
 const width=node.width/buttons.length;
 buttons.forEach((child,index)=>Object.assign(child,{x:node.x+index*width,y:node.y,width,height:node.height}));
}
function editShapeGeometry(){
 const node=pages[page].nodes[selected];if(!node)return;
 const fields=[
  ['x','X',node.x],['y','Y',node.y],['width','Width',node.width??160],
  ['height','Height',node.height??64],['angle','Angle',node.angle??0]
 ].map(([key,label,value])=>{
  const row=property(label,value),input=row.lastChild;
  input.required=true;input.step='any';input.disabled=Boolean(node.locked);
  input.min=key==='width'?12*Math.max(1,mockupButtonBarButtons(node).length):key==='height'?12:-1000000;
  input.max=1000000;
  return {key,row,input,value};
 });
 const apply=button('Apply',()=>{
  if(node.locked||fields.some(({input})=>!input.reportValidity()))return;
  const changes=fields.filter(({input,value})=>input.valueAsNumber!==value);
  if(changes.length){
   checkpoint();
   for(const {key,input} of changes)node[key]=input.valueAsNumber;
   layoutMockupButtonBar(node,mockupButtonBarButtons(node));
   render();
  }
  $('dialog').close();
 });
 apply.disabled=Boolean(node.locked);
 dialog('Edit Geometry',[...fields.map(({row})=>row),apply]);
 if(!node.locked){fields[0].input.focus();fields[0].input.select();}
}
function editShapeLink(){
 const node=pages[page].nodes[selected];if(!node)return;
 const row=property('Link',node.link||''),input=row.lastChild,message=make('p');
 input.type='url';input.maxLength=2048;message.setAttribute('role','status');
 const apply=button('Apply',()=>{
  const value=input.value.trim(),url=value?shapeLink(value):'';
  if(url===null){message.textContent='Enter an HTTP or HTTPS address without credentials.';return;}
  if((node.link||'')!==url){checkpoint();if(url)node.link=url;else delete node.link;render();}
  $('dialog').close();
 });
 dialog('Edit Link',[row,message,apply]);input.focus();
}
function editShapeTooltip(){
 const node=pages[page].nodes[selected];if(!node)return;
 const input=make('textarea');input.setAttribute('aria-label','Tooltip');input.maxLength=1000;input.rows=4;input.value=node.tooltip||'';
 dialog('Edit Tooltip',[input,button('Apply',()=>{
  if((node.tooltip||'')!==input.value){checkpoint();node.tooltip=input.value;render();}
  $('dialog').close();
 })]);
 input.focus();
}
function editShapeData(node=pages[page].nodes[selected]){
 if(!node)return;
 const entries=make('div'),message=make('p');message.setAttribute('role','status');
 const fields=[];
 function add(key='',value=''){
  if(fields.length>=40)return;
  const row=make('div');Object.assign(row.style,{display:'grid',gridTemplateColumns:'1fr 1fr auto',gap:'4px',marginBottom:'4px'});
  const k=make('input'),v=make((ios6Dialogs.has(node.kind)&&key==='Description'||(mockupContainers.has(node.kind)||mockupForms.has(node.kind))&&key==='Message')?'textarea':'input');
  for(const [input,label,max,initial] of [[k,'Property name',100,key],[v,'Property value',1000,value]]){
   input.value=initial;input.placeholder=label;input.setAttribute('aria-label',label);input.maxLength=max;input.style.minWidth=0;
  }
  const field={k,v};
  row.append(k,v,button('Remove property',()=>{fields.splice(fields.indexOf(field),1);row.remove();},'×'));
  fields.push(field);entries.append(row);
 }
 for(const [key,value] of node.data||[])add(key,value);
 if(!fields.length)add();
 dialog('Edit Data',[entries,button('Add Property',()=>add()),message,button('Apply',()=>{
  const result=fields.map(({k,v})=>[k.value.trim(),v.value]).filter(([key,value])=>key||value);
  const keys=new Set(result.map(([key])=>key));
  if(keys.has('')||keys.size!==result.length){message.textContent='Each property needs a unique name.';return;}
  if(JSON.stringify(result)!==JSON.stringify(node.data||[])){checkpoint();node.data=result;render();}
  $('dialog').close();
 })]);
}
function editShapeStyle(){
 const node=pages[page].nodes[selected];if(!node)return;
 const fields=[
  ['fillEnabled','Fill',node.fillEnabled??true],['fill','Fill Color',node.fill||'#163a32'],
  ['gradient','Gradient',node.gradient??false],['gradientColor','Gradient Color',node.gradientColor||'#0b1220'],
  ['gradientDirection','Gradient Direction',['South','North','East','West']],
  ['lineEnabled','Line',node.lineEnabled??true],['stroke','Stroke Color',node.stroke||'#7890a8'],
  ['pattern','Pattern',['Solid','Dashed','Dotted','Dash-Dot']],
  ['lineWidth','Width',node.lineWidth??1.5],['opacity','Opacity',node.opacity??100]
 ].map(([key,label,value])=>{
  const row=property(label,value),input=row.lastChild;
  if(Array.isArray(value))input.value=node[key]||value[0];
  if(input.type==='number'){input.required=true;input.min=0;input.max=100;input.step='any';}
  return {key,row,input};
 });
 const apply=button('Apply',()=>{
  if(fields.some(({input})=>!input.reportValidity()))return;
  const values=Object.fromEntries(fields.map(({key,input})=>[key,input.type==='checkbox'?input.checked:input.type==='number'?input.valueAsNumber:input.value]));
  checkpoint();applyShapeStyle(node,extractShapeStyle(values));$('dialog').close();render();
 });
 dialog('Edit Style', [...fields.map(({row})=>row),apply]);
}
function useShapeStyle(kind){
 const node=pages[page].nodes[selected];if(!node)return;
 if(kind==='copy'){styleClipboard=extractShapeStyle(node);renderInspector();return;}
 if(kind==='default'){checkpoint();defaultStyle=extractShapeStyle(node);renderInspector();return;}
 if(kind==='paste'&&styleClipboard){checkpoint();applyShapeStyle(node,styleClipboard);render();}
}
function applyArrangeValue(active,label,initial,field){
 if(active.locked){renderInspector();return;}
 const key=({'Constrain Proportions':'aspectLocked','Flip Horizontal':'flipX','Flip Vertical':'flipY'})[label]||label.toLowerCase();
 const next=field.type==='checkbox'?field.checked:field.valueAsNumber;
 const size=key==='width'||key==='height';
 const buttons=mockupButtonBarButtons(active),minWidth=12*Math.max(1,buttons.length);
 if(typeof next==='number'&&(!Number.isFinite(next)||(size&&next<(key==='width'?minWidth:12)))){field.value=initial;return;}
 const previous=active[key]??initial;
 if(next===previous)return;
 checkpoint();
 if(active.aspectLocked&&key==='width')active.height=(active.height??64)*next/(active.width??160);
 if(active.aspectLocked&&key==='height')active.width=Math.max(buttons.length?minWidth:0,(active.width??160)*next/(active.height??64));
 if(key==='x'||key==='y'){
  const delta=next-previous;
  for(const node of movingShapes(active))if(node!==active&&!node.locked)node[key]+=delta;
 }
 active[key]=next;
 if(size)layoutMockupButtonBar(active,buttons);
 render();
}
function renderInspector(){const active=pages[page].nodes[selected], tabs=active?['Style','Text','Arrange']:['Diagram','Style'];if(!tabs.includes(tab))tab=tabs[0];
 $('tabs').replaceChildren(...tabs.map(t=>{const b=button(t,()=>{tab=t;renderInspector();});b.classList.toggle('current',t===tab);return b;}));const panel=$('properties');panel.replaceChildren();
 if(tab==='Style'){const sw=make('div');sw.className='swatches';for(const c of ['#163a32','#19334d','#322c24','#593345','#323870','#195c54','#7c5626','#364153']){const b=button(c,()=>{if(active){checkpoint();active.fill=c;render();}});b.style.background=c;sw.append(b);}panel.append(sw);}
 const pageState=pages[page];
 const pageFields={'Grid Size':'gridSize','Grid Color':'gridColor','Background':'background','Paper Size':'paper','Orientation':'orientation','Page Width (mm)':'paperWidth','Page Height (mm)':'paperHeight'};
 let settings;
 if(!active&&tab==='Diagram')settings={Grid:toggles.has('Grid'),'Grid Size':pageState.gridSize??20,'Grid Color':pageState.gridColor||'#24384b','Page View':toggles.has('Page View'),Background:pageState.background||getComputedStyle(document.documentElement).getPropertyValue('--canvas').trim()||'#0d1727','Connection Arrows':toggles.has('Connection Arrows'),'Connection Points':toggles.has('Connection Points'),Guides:toggles.has('Guides'),'Paper Size':['A4','A3','Letter','Legal','Custom'],Orientation:['Portrait','Landscape']};
 else if(!active)settings={Sketch:false};
 else if(tab==='Text')settings={Text:active.name,Font:['System','Arial','Georgia','Monospace'],Size:12,Bold:false,Italic:false,Underline:false,Strikethrough:false,Alignment:['Center','Left','Right'],Vertical:['Middle','Top','Bottom'],'Font Color':'#f8fafc','Background Color':'#0b1220','Border Color':'#0b1220','Word Wrap':true,'Formatted Text':false,'Writing Direction':['Automatic','Left to Right','Right to Left'],Top:0,Bottom:0,Left:0,Right:0};
 else if(tab==='Arrange')settings={Width:active.width??160,Height:active.height??64,'Constrain Proportions':active.aspectLocked??false,X:active.x,Y:active.y,Angle:active.angle??0,'Flip Horizontal':active.flipX??false,'Flip Vertical':active.flipY??false};
 else settings={Fill:active.fillEnabled??true,'Fill Color':active.fill,Gradient:active.gradient??false,'Gradient Color':active.gradientColor||'#0b1220','Gradient Direction':['South','North','East','West'],Line:active.lineEnabled??true,'Stroke Color':active.stroke||'#7890a8',Pattern:['Solid','Dashed','Dotted','Dash-Dot'],Width:active.lineWidth??1,Perimeter:0,Opacity:active.opacity??100,Rounded:false,Glass:false,Shadow:false,Sketch:false,'Line Start':['None','Arrow'],'Line End':['None','Arrow'],Waypoints:['Straight','Orthogonal','Curved'],'Line Jumps':['None','Arc','Gap','Sharp']};
 if(!active&&tab==='Diagram'&&pageState.paper==='Custom')Object.assign(settings,{'Page Width (mm)':pageState.paperWidth??210,'Page Height (mm)':pageState.paperHeight??297});
 for(const [k,v] of Object.entries(settings)){const row=property(k,v);
 if(!active&&tab==='Diagram'){
  if(Array.isArray(v))row.lastChild.value=pageState[pageFields[k]]||v[0];
 }if(active&&tab==='Style'&&k==='Gradient Direction')row.lastChild.value=active.gradientDirection||'South';if(active&&tab==='Style'&&k==='Pattern')row.lastChild.value=active.pattern||'Solid';if(active&&tab==='Text'&&active.text?.[k]!==undefined){const field=row.lastChild;if(field.type==='checkbox')field.checked=active.text[k];else field.value=active.text[k];}row.lastChild.onchange=e=>{
 if(!active&&tab==='Diagram'&&pageFields[k]){
  const field=e.target, value=field.type==='number'?field.valueAsNumber:field.value;
  if(field.type==='number'){
   const [min,max]=k==='Grid Size'?[2,200]:[25,2000];
   if(!Number.isFinite(value)||value<min||value>max){field.value=v;return;}
  }
  checkpoint();pageState[pageFields[k]]=value;render();return;
 }
 if(!active&&typeof v==='boolean'&&toggles.has(k)!==e.target.checked)toggle(k);const key={'Fill':'fillEnabled','Fill Color':'fill','Line':'lineEnabled','Stroke Color':'stroke','Gradient':'gradient','Gradient Color':'gradientColor','Gradient Direction':'gradientDirection','Pattern':'pattern','Opacity':'opacity','Width':'lineWidth'}[k];
 if(active&&tab==='Style'&&key){const field=e.target;const value=field.type==='checkbox'?field.checked:field.type==='number'?field.valueAsNumber:field.value;if(typeof value==='number'&&(!Number.isFinite(value)||value<0||k==='Opacity'&&value>100)){field.value=v;return;}checkpoint();active[key]=value;render();}
 if(active&&tab==='Text'){
  const field=e.target;
  const value=field.type==='checkbox'?field.checked:field.type==='number'?field.valueAsNumber:field.value;
  if(typeof value==='number'&&(!Number.isFinite(value)||value<0||k==='Size'&&(value<6||value>120))){field.value=active.text?.[k]??v;return;}
  checkpoint();if(k==='Text')active.name=value;else{active.text??={};active.text[k]=value;}render();return;
 }
 if(active&&tab==='Arrange')applyArrangeValue(active,k,v,e.target);
 };
 if(active&&tab==='Arrange'&&typeof v==='number')row.lastChild.onkeydown=e=>{
  if(e.key!=='Enter')return;
  e.preventDefault();e.stopPropagation();
  applyArrangeValue(active,k,v,e.currentTarget);
 };
 panel.append(row);}
 if(!active&&tab==='Diagram'){
  const controls=make('div');controls.className='property';controls.append(make('span','Background Image'));
  controls.append(button(pageState.backgroundImage?'Replace Image':'Choose Image',choosePageImage));
  if(pageState.backgroundImage)controls.append(button('Remove Image',()=>{checkpoint();delete pageState.backgroundImage;render();}));
  panel.append(controls);
 }
 if(active&&tab==='Arrange'){
  panel.append(button('Edit Geometry',editShapeGeometry));
  for(const name of ['To Front','To Back','Bring Forward','Send Backward','Autosize'])panel.append(button(name,actions[name]));
 }
 if(active&&tab==='Style'){panel.append(button('Edit Style...',editShapeStyle));
 if(shapeLink(active.link))panel.append(button('Open Link',()=>openShapeLink(active)));
 const copy=button('Copy Style',()=>useShapeStyle('copy')),paste=button('Paste Style',()=>useShapeStyle('paste')),asDefault=button('Set as Default Style',()=>useShapeStyle('default'));
 paste.disabled=!styleClipboard;panel.append(copy,paste,asDefault);
 const details=make('details');details.append(make('summary','Property / Value'));const checked=new Set(['Connectable','Allow Arrows','Resize Children','Expand','Editable']);const flags=new Set(['Hide Label','Rotate Constraint','Connectable','Allow Arrows','Snap to Point','Fixed Dash','Container','Drop Target','Collapsible','Resize Children','Expand','Contract','Editable','Edit Icon','Move Icon']);const samples={Search:'',ID:'shape-'+(selected+1),Shape:active.kind,Size:20,'Arc Size':20,'Fill Opacity':100,'Stroke Opacity':100,'Text Overflow':'Visible','Text Flow Shape':'Automatic','Text Flow Padding':2,Direction:'East',Constraint:'None','Outline Connect':'Default',Perimeter:'Rectangle'};
 const lock=button(active.locked?'Unlock':'Lock',()=>lockSelection());panel.append(lock);
 const fields=catalog.fields.map(k=>property(k,flags.has(k)?checked.has(k):samples[k]||''));fields[0].lastChild.oninput=e=>fields.slice(1).forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(e.target.value.toLowerCase()));details.append(...fields);panel.append(details);}
}
function renderLibraries(){const query=$('search').value.trim().toLowerCase(), list=$('libraries');list.replaceChildren();catalog.libs.forEach((name,index)=>{if(hiddenLibraries.has(index))return;const shapes=libraryShapes[name]||[];const matches=shapes.filter(x=>x.toLowerCase().includes(query)||kubernetesStencils.get(x)?.tags.includes(query)||sitemapStencils.get(x)?.tags.includes(query)||salesforceIcons.get(x)?.tags.includes(query)||alibabaCloudStencils.get(x)?.tags.includes(query)||libraryImageEntries.get(x)?.tags?.includes(query)||aws17Stencils.get(x)?.tags.includes(query)||networkVectorStencils.get(x)?.tags.includes(query)||cumulusStencils.get(x)?.tags.includes(query)||gcpPaths.get(x)?.tags.includes(query)||gcpCellTemplates.get(x)?.tags.includes(query)||aws17GroupFrames.get(x)?.name.toLowerCase().includes(query)||aws18Arrows.get(x)?.name.toLowerCase().includes(query));if(query&&!name.toLowerCase().includes(query)&&!matches.length)return;
 const section=make('details');section.open=name==='General'||Boolean(query);section.append(make('summary',name));if(shapes.length){const grid=make('div');grid.className='shapes';for(const shape of query&&matches.length?matches:shapes){const b=button(shape,()=>insertLibraryShape(shape));b.replaceChildren(stencilPreview(shape));const preview=make('span',shape.startsWith('Table (')?'Table':shape==='Link Connector'?'Link':shape==='Misc: Note'?'Note':name==='Misc'&&miscPartialRectangles.has(shape)?'Partial Rectangle':shape.endsWith('Curly Brace')&&name==='Misc'?shape.replace('Brace','Bracket'):shape.startsWith('Advanced ')?shape.slice(9):shape.startsWith('Basic: Partial Rectangle')?'Partial Rectangle':(androidNavigationStencils.has(shape)?androidNavigationStencils.get(shape).name.replace(/ Bar [1-6]/,' Bar'):libraryStencils.get(shape)?.name)||libraryImageEntries.get(shape)?.name||cumulusStencils.get(shape)?.name||gcpPaths.get(shape)?.name||gcpCellTemplates.get(shape)?.name||diagramPrimitive(shape)?.name||bootstrapExtras.get(shape)?.name||dataFlowShapes.get(shape)?.name||entityRelationShapes.get(shape)?.name||relationStencil(shape)?.name||salesforceComponents.get(shape)?.name||salesforceIcons.get(shape)?.name||alibabaCloudStencils.get(shape)?.name||aws17Stencils.get(shape)?.name||networkVectorStencils.get(shape)?.name||aws17GroupFrames.get(shape)?.name||aws18Arrows.get(shape)?.name||iosIcons.get(shape)?.name||iosDevices.get(shape)?.name||ios6Devices.get(shape)?.name||ios6Backgrounds.get(shape)?.name||ios6ButtonBars.get(shape)?.name||ios6AppBars.get(shape)?.name||ios6TopBars.get(shape)?.name||ios6Navigation.get(shape)?.name||ios6Selections.get(shape)?.name||ios6Forms.get(shape)?.name||ios6Dialogs.get(shape)?.name||ios6LegacyIcons.get(shape)?.name||ios6Keyboards.get(shape)?.name||ios6Locations.get(shape)?.name||ios6CaptionedArtwork.get(shape)?.name||ios6Pins.get(shape)?.name||ios6Media.get(shape)?.name||ios6Progress.get(shape)?.name||ios6ScreenControls.get(shape)?.name||kubernetesStencils.get(shape)?.name||sitemapStencils.get(shape)?.name||mockupButtons.get(shape)?.name||mockupContainers.get(shape)?.name||mockupForms.get(shape)?.name||mockupGraphics.get(shape)?.name||mockupMarkup.get(shape)?.name||mockupMisc.get(shape)?.name||mockupNavigation.get(shape)?.name||mockupText.get(shape)?.name||(shape==="iOS6: Button group, horizontal"?ios6HorizontalGroup.name:null)||iosControls.get(shape)?.name||iosAppBars.get(shape)?.name||iosSegmentedBars.get(shape)?.name||iosSearchPanels.get(shape)?.name||iosMessagePanels.get(shape)?.name||iosKeyboards.get(shape)?.name||iosMiscStencils.get(shape)?.name||iosUtilityControls.get(shape)?.name||(Object.hasOwn(entityRelationTables,shape)?shape.slice(4):null)||sapConnectors.get(shape)?.name||diagramComposites.get(shape)?.name||atlassianVectorTemplates.get(shape)?.name||(shape===issueShape?'Issue':null)||(shape.startsWith('Android: ')?androidBadges.get(shape)?.name||(androidMenus.has(shape)?'Menu bar':androidQuickscroll.has(shape)?'Quickscroll':androidFinalShapes.get(shape)?.type==='swatch'?'Color':shape.startsWith('Android: Switch ')?shape.slice(9).replace(/ \((?:Dark|Bright)\)$/,''):shape.slice(9)):shape));if(name==='General'&&shape==='Vertical Container')preview.textContent='Container';preview.className='stencil-name';b.append(preview);b.draggable=true;b.ondragstart=e=>e.dataTransfer.setData('text/plain',shape);grid.append(b);}section.append(grid);}list.append(section);});renderCustomLibraries(list,query);}
const libraryStorage='adigundrawsheet.libraries.v1';
const openLibraries=new Map();
const libraryFileFormat='AdigunDrawSheet Shape Library';
function normalizeShapeLibrary(library){
 if(typeof library?.name!=='string'||!library.name.trim()||library.name.length>80||
    !Array.isArray(library.shapes)||!library.shapes.length||library.shapes.length>60)throw new Error('This shape library is invalid.');
 const normalized=library.shapes.map(shape=>({...shape,nodeId:undefined,groupId:undefined,seedKey:undefined,layerId:undefined}));
 const state=validateDiagram({format:diagramFormat,version:1,diagram:{title:library.name,page:0,pages:[{name:'Shapes',nodes:normalized}]}});
 return {name:library.name.trim(),shapes:state.pages[0].nodes};
}
function readCustomLibraries(){
 const libraries=JSON.parse(localStorage.getItem(libraryStorage)||'[]');
 if(!Array.isArray(libraries)||libraries.length>30)throw new Error('Saved libraries could not be read.');
 return libraries.map(normalizeShapeLibrary);
}
function openCustomLibrary(library){
 openLibraries.set(library.name,library);$('search').value='';renderLibraries();$('dialog').close();
}
function storeCustomLibrary(library){
 const libraries=readCustomLibraries();
 if(libraries.some(saved=>saved.name.toLowerCase()===library.name.toLowerCase()))throw new Error('A library with this name already exists.');
 if(libraries.length>=30)throw new Error('This browser already has 30 saved libraries.');
 localStorage.setItem(libraryStorage,JSON.stringify([...libraries,library]));
 openCustomLibrary(library);
}
function decodeLibraryFile(data){
 if(data?.format!==libraryFileFormat||data.version!==1)throw new Error('Choose a valid AdigunDrawSheet shape library.');
 return normalizeShapeLibrary(data.library);
}
function openLibraryFromDevice(){
 const file=make('input');file.type='file';file.accept='.json,application/json';file.setAttribute('aria-label','Library file');
 const status=make('p');status.setAttribute('role','status');
 const open=button('Open',async()=>{
  const source=file.files[0];if(!source)return;
  open.disabled=true;
  try{
   if(source.size>maxDiagramBytes)throw new Error('Choose a shape library under 2 MB.');
   let data;try{data=JSON.parse(await source.text());}catch{throw new Error('The library file is not valid JSON.');}
   const library=decodeLibraryFile(data);
   if(!$('dialog').open||!file.isConnected)return;
   storeCustomLibrary(library);
  }catch(error){status.textContent=error.name==='QuotaExceededError'?'This browser is out of space for shape libraries.':error.message;}
  finally{open.disabled=!file.files.length;}
 });
 open.disabled=true;file.onchange=()=>{open.disabled=!file.files.length;status.textContent='';};
 dialog('Open Library from Device',[file,status,open]);
}
function customShape(node,x=350,y=180){
 const {name,kind,layerId,nodeId,containerId,groupId,seedKey,...attributes}=structuredClone(node);
 insert(name,x,y,{...attributes,kind});
}
function renderCustomLibraries(list,query){
 for(const library of openLibraries.values()){
  const matching=library.name.toLowerCase().includes(query)?library.shapes:library.shapes.filter(shape=>shape.name.toLowerCase().includes(query));
  if(!matching.length)continue;
  const section=make('details');section.open=true;section.append(make('summary',library.name));
  const grid=make('div');grid.className='shapes';
  for(const shape of matching){
   const item=button(shape.name,()=>customShape(shape));item.replaceChildren(stencilPreview(shape.kind));
   const label=make('span',shape.name);label.className='stencil-name';item.append(label);grid.append(item);
  }
  section.append(grid);list.prepend(section);
 }
}
function newShapeLibrary(){
 const shapes=selectedShapes();
 const name=property('Library name',''),status=make('p');status.setAttribute('role','status');name.lastChild.maxLength=80;
 if(!shapes.length)status.textContent='Select one or more shapes to add to the library.';
 const save=button('Save Library',()=>{
  const label=name.lastChild.value.trim();
  if(!label){status.textContent='Enter a library name.';return;}
  if(shapes.length>60){status.textContent='A library can contain up to 60 shapes.';return;}
  try{
   const library=normalizeShapeLibrary({name:label,shapes});
   storeCustomLibrary(library);
  }catch(error){status.textContent=error.name==='QuotaExceededError'?'This browser is out of space for shape libraries.':error.message;}
 });
 save.disabled=!shapes.length;
 dialog('New Library',[name,status,save]);name.lastChild.focus();
}
function openBrowserLibrary(){
 let libraries;try{libraries=readCustomLibraries();}catch(error){dialog('Open Library',[make('p',error.message)]);return;}
 const items=libraries.map(library=>{
  const row=make('div');row.className='property';
  row.append(button(library.name,()=>openCustomLibrary(library)),
   button('Download '+library.name,()=>{
    const contents=JSON.stringify({format:libraryFileFormat,version:1,library},null,2);
    downloadBlob(contents,diagramMime,'.adigundrawsheet-library.json',library.name);
   },'Download'));
  return row;
 });
 dialog('Open Library',items.length?items:[make('p','No shape libraries have been saved.')]);
}
$('search').oninput=renderLibraries;
$('more').onclick=()=>dialog('More Shapes',catalog.libs.map((name,index)=>{const row=property(name,!hiddenLibraries.has(index));row.lastChild.onchange=e=>{e.target.checked?hiddenLibraries.delete(index):hiddenLibraries.add(index);renderLibraries();};return row;}));
canvas.ondragover=e=>e.preventDefault();
canvas.ondrop=e=>{
 e.preventDefault();
 const name=e.dataTransfer.getData('text/plain');
 if(!knownShapes.has(name))return;
 const point=canvasPoint(e);
 if(point)insertLibraryShape(name,point);
};
function beginConnection(){
 freehand=null;const source=pages[page].nodes[selected];
 if(!source)return;
 connectionSource=connectionSource===source?null:source;
 render();
 if(connectionSource)drawing.querySelectorAll('.node')[selected]?.focus();
}
function connectorLabels(kind){
 if(salesforceConnectors.get(kind)?.badge)return ['Relationship'];
 if(kind==='Connector with Label')return ['Label'];
 if(kind==='Connector with Labels')return ['Label','Source','Target'];
 return [];
}
function drawGeneralConnectorDetails(path,edge){
 const names=connectorLabels(edge.paletteKind);
 if(!names.length&&edge.paletteKind!=='Connector with Symbol')return;
 const length=path.getTotalLength();
 const midpoint=path.getPointAtLength(length/2);
 const overlay=svg('g',{class:'connector-details','pointer-events':'none'});
 if(edge.paletteKind==='Connector with Symbol'){
  const {x,y}=midpoint;
  overlay.append(svg('rect',{x:x-10,y:y-7,width:20,height:14,fill:'var(--sub)',stroke:'#8da4b9'}));
  overlay.append(svg('path',{d:'M'+(x-10)+' '+(y-7)+'L'+x+' '+y+'L'+(x+10)+' '+(y-7),fill:'none',stroke:'#8da4b9'}));
 }
 for(const [index,name] of names.entries()){
  const point=index===0?midpoint:path.getPointAtLength(index===1?0:length);
  const text=svg('text',{x:point.x,y:point.y+(index===0?4:-5),'text-anchor':['middle','start','end'][index],'font-size':12,fill:'var(--text)',stroke:'var(--sub)','stroke-width':4,'paint-order':'stroke'});
  text.textContent=edge.labels?.[index]??name;
  overlay.append(text);
 }
 drawing.append(overlay);
}
function editConnectorEndpoints(edge){
 const documentPage=pages[page];
 const candidates=documentPage.nodes.filter(node=>shapeVisible(node,documentPage));
 const endpoint=(label,id)=>{
  const field=make('label',label), select=make('select');
  for(const [index,node] of candidates.entries()){
   const option=make('option',`${node.name||node.kind} (${index+1})`);
   option.value=String(index);option.selected=node.nodeId===id;select.append(option);
  }
  field.append(select);return {field,select};
 };
 const from=endpoint('Source',edge.from),to=endpoint('Target',edge.to);
 const defaultLabels=connectorLabels(edge.paletteKind??edge.relation);
 const labels=defaultLabels.map((name,index)=>{const field=property(name,'');field.lastChild.value=edge.labels?.[index]??name;return field;});
 for(const field of labels)field.lastChild.maxLength=200;
 const save=button('Apply',()=>{
  const source=candidates[Number(from.select.value)],target=candidates[Number(to.select.value)];
  if(!source||!target||source===target)return;
  const values=labels.map(field=>field.lastChild.value);
  const changed=values.some((value,index)=>value!==(edge.labels??defaultLabels)[index]);
  if(source.nodeId!==edge.from||target.nodeId!==edge.to||changed){
   checkpoint();edge.from=ensureNodeId(source,documentPage.nodes);edge.to=ensureNodeId(target,documentPage.nodes);
   if(changed)edge.labels=values;
  }
  $('dialog').close();render();
 });
 const update=()=>{save.disabled=from.select.value===to.select.value;};
 from.select.onchange=to.select.onchange=update;update();
 dialog('Connector endpoints',[from.field,to.field,...labels,save,button('Cancel',()=>$('dialog').close())]);
}
function connectTo(target){
 const pending=connectionSource;
 if(pending?.paletteConnector&&!pending.node){
  pending.node=target;
  render();
  return;
 }
 const source=pending?.paletteConnector?pending.node:pending;
 connectionSource=null;
 if(!source||source===target){render();return;}
 const documentPage=pages[page], nodes=documentPage.nodes;
 const style=pending.paletteConnector?pending.style:nextConnection;
 if(documentPage.edges?.some(edge=>source.nodeId===edge.from&&target.nodeId===edge.to&&edge.relation===style.relation&&edge.paletteKind===style.paletteKind)){render();return;}
 checkpoint();
 documentPage.edges??=[];
 documentPage.edges.push({from:ensureNodeId(source,nodes),to:ensureNodeId(target,nodes),...style});
 selected=nodes.indexOf(target);render();
}
function beginTransform(event,node,mode,hx=0,hy=0){
 if(event.button!==0||node.locked||connectionSource||freehand||spacePan)return;
 const origin=canvasPoint(event);if(!origin)return;
 event.stopPropagation();event.preventDefault();
 const width=node.width??160,height=node.height??64,angle=node.angle??0;
 drag={mode,id:event.pointerId,shape:node,origin,hx,hy,width,height,angle,x:node.x,y:node.y,before:snapshot(),original:{x:node.x,y:node.y,width:node.width,height:node.height,angle:node.angle,chamfer:node.chamfer}};
 if(mode==='resize')drag.barButtons=mockupButtonBarButtons(node).map(child=>({child,x:child.x,y:child.y,width:child.width,height:child.height}));
 canvas.setPointerCapture(event.pointerId);
}
function resizeBounds(state,point,lockAspect){
 const angle=state.angle*Math.PI/180,cos=Math.cos(angle),sin=Math.sin(angle);
 const dx=point.x-state.origin.x,dy=point.y-state.origin.y;
 const dw=state.hx*(dx*cos+dy*sin),dh=state.hy*(-dx*sin+dy*cos);
 const minWidth=12*Math.max(1,state.barButtons?.length??0);
 let width=Math.max(minWidth,state.width+dw),height=Math.max(12,state.height+dh);
 if(lockAspect){
  const factor=state.hx&&(!state.hy||Math.abs(dw/state.width)>=Math.abs(dh/state.height))?width/state.width:height/state.height;
  const scale=Math.max(factor,minWidth/state.width,12/state.height);
  width=state.width*scale;height=state.height*scale;
 }
 const shiftX=state.hx*(width-state.width)/2,shiftY=state.hy*(height-state.height)/2;
 return {width,height,x:state.x+state.width/2+shiftX*cos-shiftY*sin-width/2,y:state.y+state.height/2+shiftX*sin+shiftY*cos-height/2};
}
function transformShape(state,point,shift){
 if(state.mode==='chamfer'){
  const angle=state.angle*Math.PI/180;
  const localX=(point.x-state.origin.x)*Math.cos(angle)+(point.y-state.origin.y)*Math.sin(angle);
  const change=localX*160/state.width*(state.shape.flipX?-1:1);
  return {chamfer:Math.min(160,Math.max(0,(state.original.chamfer??Math.min(160,4800/state.width))+change))};
 }
 if(state.mode==='resize')return resizeBounds(state,point,shift||state.shape.aspectLocked);
 const cx=state.x+state.width/2,cy=state.y+state.height/2;
 const start=Math.atan2(state.origin.y-cy,state.origin.x-cx),end=Math.atan2(point.y-cy,point.x-cx);
 const angle=state.angle+(end-start)*180/Math.PI;
 return {angle:shift?Math.round(angle/15)*15:angle};
}
function canvasPoint(event){
 const matrix=canvas.getScreenCTM();
 return matrix?new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse()):null;
}
function beginMockupScroll(event,node,thumb){
 if(event.button!==0||event.altKey||event.ctrlKey||event.metaKey||spacePan||freehand||connectionSource)return;
 const matrix=thumb.getScreenCTM()?.inverse();
 if(!matrix)return;
 event.stopPropagation();event.preventDefault();
 const origin=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix).x;
 drag={mode:'mockupScroll',id:event.pointerId,shape:node,origin,matrix,travel:Number(thumb.dataset.scrollTravel),
  position:progressValue(node.data,'Position',20),data:node.data,before:snapshot()};
 canvas.setPointerCapture(event.pointerId);
 selectShapes([node]);
}
canvas.onclick=()=>{if(drag?.moved||freehand)return;connectionSource=null;selectShapes([]);};
canvas.onwheel=e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();changeZoom(zoom*Math.exp(-e.deltaY*.002),canvasPoint(e));};
canvas.onpointerdown=e=>{
 if(freehand&&e.button===0&&!e.altKey&&!spacePan){
  if(freehand.erase)return;
  const point=canvasPoint(e);if(!point)return;
  e.preventDefault();const active=pages[page];
  if((active.strokes?.length??0)>=1000)return;
  drag={mode:'freehand',id:e.pointerId,before:snapshot(),stroke:{layerId:active.activeLayer||'background',color:freehand.color,width:freehand.width,opacity:freehand.opacity,points:[[point.x,point.y],[point.x+.01,point.y]]}};
  revealActiveLayer(active);active.strokes??=[];active.strokes.push(drag.stroke);canvas.setPointerCapture(e.pointerId);render();return;
 }
 if(e.button===0&&!e.altKey&&!spacePan&&!freehand&&!connectionSource&&!drag){
  const origin=canvasPoint(e);if(origin)drag={mode:'marquee',id:e.pointerId,origin,startX:e.clientX,startY:e.clientY,extend:e.shiftKey};
  return;
 }
 if(e.button!==1&&!e.altKey&&!(spacePan&&e.button===0))return;
 e.preventDefault();
 const matrix=canvas.getScreenCTM();if(!matrix)return;drag={mode:'pan',id:e.pointerId,x:e.clientX,y:e.clientY,origin:{...pan},scaleX:matrix.a,scaleY:matrix.d};
 canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing';
};
canvas.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 if(drag.mode==='mockupScroll'){
  const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(drag.matrix).x;
  const next=Math.round(1000*Math.max(0,Math.min(100,drag.position+(x-drag.origin)*100/drag.travel)))/1000;
  if(next===progressValue(drag.shape.data,'Position',20))return;
  drag.moved=true;
  drag.shape.data=[['Position',String(next)],...(drag.data??[]).filter(([key])=>key!=='Position')];
  render();return;
 }
 if(drag.mode==='marquee'){
  if(!drag.moved&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<4)return;
  const target=canvasPoint(e);if(!target)return;
  if(!drag.moved){canvas.setPointerCapture(e.pointerId);drag.moved=true;}
  drag.target=target;
  const x=Math.min(target.x,drag.origin.x),y=Math.min(target.y,drag.origin.y);
  const width=Math.abs(target.x-drag.origin.x),height=Math.abs(target.y-drag.origin.y);
  drawing.querySelector('.selection-marquee')?.remove();
  drawing.append(svg('rect',{class:'selection-marquee',x,y,width,height,fill:'#22c55e','fill-opacity':.12,stroke:'#22c55e','stroke-dasharray':'4 3','vector-effect':'non-scaling-stroke','pointer-events':'none'}));
  return;
 }
 if(drag.mode==='freehand'){
  const point=canvasPoint(e);
  if(point&&drag.stroke.points.length<2000){drag.stroke.points.push([point.x,point.y]);render();}
  return;
 }
 if(drag.mode==='pan'){
  drag.moved=true;pan={x:drag.origin.x-(e.clientX-drag.x)*1/drag.scaleX,y:drag.origin.y-(e.clientY-drag.y)*1/drag.scaleY};render();return;
 }
 if(['resize','rotate','chamfer'].includes(drag.mode)){
  const point=canvasPoint(e);if(!point)return;
  if(!drag.moved&&Math.hypot(point.x-drag.origin.x,point.y-drag.origin.y)<1)return;
  drag.moved=true;Object.assign(drag.shape,transformShape(drag,point,e.shiftKey));
  if(drag.barButtons)layoutMockupButtonBar(drag.shape,drag.barButtons.map(({child})=>child));
  render();return;
 }
 if(!drag.moved&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<4)return;
 const point=canvasPoint(e);if(!point)return;
 if(!drag.moved){
  drag.before=snapshot();drag.moved=true;canvas.setPointerCapture(e.pointerId);
  const members=groupMembers(drag.shape);
  drag.members=movingShapes(drag.shape).filter(node=>!node.locked).map(node=>({node,x:node.x,y:node.y}));
  selectShapes(members.filter(node=>node!==drag.shape).concat(drag.shape));
 }
 const snapped=snapShape(drag,drag.x+point.x-drag.origin.x,drag.y+point.y-drag.origin.y);
 for(const member of drag.members){member.node.x=member.x+snapped.x-drag.x;member.node.y=member.y+snapped.y-drag.y;}
 drag.guideX=snapped.guideX;drag.guideY=snapped.guideY;render();
};
canvas.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 if(drag.mode==='marquee'&&drag.moved){
  const {origin,target,extend}=drag;
  const minX=Math.min(origin.x,target.x),maxX=Math.max(origin.x,target.x),minY=Math.min(origin.y,target.y),maxY=Math.max(origin.y,target.y);
  const inside=pages[page].nodes.filter(node=>{
   if(!shapeVisible(node))return false;
   const bounds=alignmentAnchors(node);
   return bounds.x[0]>=minX&&bounds.x[2]<=maxX&&bounds.y[0]>=minY&&bounds.y[2]<=maxY;
  });
  selectShapes(extend?[...new Set([...selectedShapes(),...inside])]:inside);
 }
 else if(drag.mode==='freehand')checkpoint(drag.before);
 else if(drag.moved&&drag.mode!=='pan'&&drag.mode!=='marquee'&&(drag.mode!=='shape'||drag.shape.x!==drag.x||drag.shape.y!==drag.y)){
  if(drag.mode==='shape')setShapeContainer(drag.shape);
  checkpoint(drag.before);
 }
 drawing.querySelectorAll('.alignment-guide').forEach(line=>line.remove());
 const finished=drag;
 if(finished.mode==='pan')canvas.style.cursor=spacePan?'grab':freehand?'crosshair':'';
 setTimeout(()=>{if(drag===finished)drag=null;},0);
};
canvas.onpointercancel=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 if(drag.mode==='mockupScroll'){drag.shape.data=drag.data;render();}
 else if(drag.mode==='freehand'){pages[page].strokes.pop();render();}
 else if(drag.mode==='shape'&&drag.moved){for(const member of drag.members){member.node.x=member.x;member.node.y=member.y;}render();}
 else if(drag.mode==='marquee')drawing.querySelector('.selection-marquee')?.remove();
 else if(drag.moved&&drag.mode!=='pan'){
  Object.assign(drag.shape,drag.original||{x:drag.x,y:drag.y});
  for(const {child,...bounds} of drag.barButtons??[])Object.assign(child,bounds);
  render();
 }
 drag=null;drawing.querySelectorAll('.alignment-guide').forEach(line=>line.remove());canvas.style.cursor=spacePan?'grab':freehand?'crosshair':'';
};
function pageBox(){
 const {orientation='Portrait',paper='A4'}=pages[page];
 const sizes={A4:[210,297],A3:[297,420],Letter:[216,279],Legal:[216,356]};
 const [w,h]=paper==='Custom'?[pages[page].paperWidth??210,pages[page].paperHeight??297]:(sizes[paper]||sizes.A4);
 const factor=2.5;
 return {x:48,y:56,width:(orientation==='Landscape'?h:w)*factor,height:(orientation==='Landscape'?w:h)*factor};
}
function diagramBounds(){
 const helpers=[...drawing.querySelectorAll('.page-guide,.selection-handles,.hover-arrows,.freehand-erase-target,.alignment-guide,.selection-marquee')];
 const saved=helpers.map(node=>node.style.display);
 try{helpers.forEach(node=>node.style.display='none');return drawing.getBBox();}
 finally{helpers.forEach((node,index)=>node.style.display=saved[index]);}
}
function fitCanvas(mode){
 const paper=pageBox(),art=mode==='Page Width'?paper:diagramBounds();
 const bounds=art.width||art.height?art:paper,margin=42;
 const desired=mode==='Page Width'?900/(bounds.width+margin*2):Math.min(900/(bounds.width+margin*2),650/(bounds.height+margin*2));
 const next=Math.min(4,Math.max(.25,desired));
 pan={x:bounds.x+bounds.width/2-450/next,y:mode==='Page Width'?bounds.y-margin:bounds.y+bounds.height/2-325/next};
 changeZoom(next,null);
 document.querySelector('#tools select').value=mode;
}
function changeZoom(value,anchor={x:pan.x+450/zoom,y:pan.y+325/zoom}){const next=Math.min(4,Math.max(.25,value));if(anchor)pan=zoomFromAnchor(pan,anchor,zoom,next);zoom=next;const label=Math.round(100*zoom)+'%';$('zoom').textContent=label;const picker=document.querySelector('#tools select');if(picker&&[...picker.options].some(o=>o.value===label))picker.value=label;render();}
function renderPages(){$('pages').replaceChildren(...pages.map((p,i)=>{const b=button(p.name,()=>switchPage(i));b.classList.toggle('current',i===page);return b;}));}
function switchPage(i){additionalSelection.clear();tagFilter=null;connectionSource=null;freehand=null;page=i;selected=null;tab='Diagram';renderPages();resetView();}
$('addPage').onclick=()=>{let n=1;while(pages.some(p=>p.name==='Page-'+n))n++;checkpoint();pages.push({name:'Page-'+n,nodes:[],seed:false});switchPage(pages.length-1);};
$('listPages').onclick=()=>dialog('Pages',pages.map((p,i)=>button(p.name,()=>{$('dialog').close();switchPage(i);})));
$('pageOptions').onclick=()=>{const rename=property('Name',pages[page].name);const action=(name,fn)=>button(name,()=>{$('dialog').close();fn();});dialog('Page options',[rename,action('Rename',()=>{checkpoint();pages[page].name=rename.lastChild.value.trim()||pages[page].name;renderPages();}),action('Duplicate',()=>{checkpoint();const p=structuredClone(pages[page]);p.name+=' Copy';pages.splice(page+1,0,p);switchPage(page+1);}),action('Delete',()=>{if(pages.length>1){checkpoint();pages.splice(page,1);switchPage(Math.min(page,pages.length-1));}}),...[-1,1].map(d=>action(d<0?'Move Left':'Move Right',()=>{const to=page+d;if(to>=0&&to<pages.length){checkpoint();[pages[page],pages[to]]=[pages[to],pages[page]];switchPage(to);}}))]);};
const shortcutMap={Save:'Ctrl+S','Save as...':'Ctrl+Shift+S','Print...':'Ctrl+P',Undo:'Ctrl+Z',Redo:'Ctrl+Y',Cut:'Ctrl+X',Copy:'Ctrl+C',Paste:'Ctrl+V',Duplicate:'Ctrl+D','Edit Data':'Ctrl+M','Edit Style':'Ctrl+E','Select All':'Ctrl+A','Lock/Unlock':'Ctrl+L',Group:'Ctrl+G',Ungroup:'Ctrl+Shift+G'};
$('shortcuts').onclick=()=>dialog('Keyboard Shortcuts',Object.entries(shortcutMap).map(([k,v])=>make('p',k+' · '+v)));
$('title').oninput=()=>$('save').hidden=false;
$('save').onclick=()=>openSave();
const storageKey='adigundrawsheet.documents.v1';
let activeDocumentId=null;
function localDocuments(){
 const value=JSON.parse(localStorage.getItem(storageKey)||'[]');
 if(!Array.isArray(value)||value.some(item=>!item||typeof item.id!=='string'||typeof item.title!=='string'||!Array.isArray(item.pages)||!item.pages[item.page]||item.pages.some(page=>!Array.isArray(page.nodes))))throw new Error('Invalid saved document list.');
 return value;
}
function openSave(copy=false,suggestedTitle=$('title').value,afterSave=null){
 const name=property('Name',suggestedTitle),message=make('p');
 message.setAttribute('role','status');
 const save=button('Save',()=>{
  const title=name.lastChild.value.trim();
  if(!title){message.textContent='Enter a diagram name.';return;}
  try{
   const documents=localDocuments();
   const id=copy||!activeDocumentId?(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)):activeDocumentId;
   const state={...snapshot(),title,id};
   localStorage.setItem(storageKey,JSON.stringify([state,...documents.filter(item=>item.id!==id)]));
   activeDocumentId=id;
   $('title').value=title;
   $('save').hidden=true;
   $('dialog').close();
  }catch{message.textContent='The browser could not save this diagram.';return;}
  afterSave?.();
 });
 dialog(copy?'Save as...':'Save',[name,message,save]);
 name.lastChild.focus();name.lastChild.select();
}
const diagramMime='application/json';
const maxDiagramBytes=2_000_000;
const diagramFormat='AdigunDrawSheet';
function downloadBlob(data,type,extension,title=$('title').value){
 const blob=data instanceof Blob?data:new Blob([data],{type});
 const url=URL.createObjectURL(blob),link=make('a');
 link.href=url;link.download=(title.trim().replace(/[^\p{Letter}\p{Number} ._-]/gu,'-').slice(0,90)||'diagram')+extension;
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function downloadDiagram(){
 const data=JSON.stringify({format:diagramFormat,version:1,diagram:snapshot()},null,2);
 downloadBlob(data,diagramMime,'.adigundrawsheet.json');
}
function buildStandaloneSvg(){
 const artwork=drawing.cloneNode(true);
 artwork.removeAttribute('id');
 artwork.querySelectorAll('.selection-handles,.hover-arrows,.page-guide,.freehand-erase-target,.alignment-guide,.selection-marquee').forEach(node=>node.remove());
 for(const node of artwork.querySelectorAll('[tabindex],[role],[aria-label]'))for(const attr of ['tabindex','role','aria-label'])node.removeAttribute(attr);
 const labelColor=getComputedStyle(document.documentElement).getPropertyValue('--text').trim()||'#0b1220';
 for(const label of artwork.querySelectorAll('.shape-label text,.table-cell-label')){
  if(!label.style.fill)label.style.fill=labelColor;
 }
 const output=svg('svg',{role:'img','aria-label':$('title').value});
 const defs=svg('defs',{}),marker=canvas.querySelector('#arrow').cloneNode(true);
 marker.id='export-arrow';
 defs.append(marker);
 for(const attr of ['marker-start','marker-end'])for(const path of artwork.querySelectorAll('['+attr+'="url(#arrow)"]'))path.setAttribute(attr,'url(#export-arrow)');
 output.append(defs,artwork);
 const host=make('div');Object.assign(host.style,{position:'fixed',visibility:'hidden',pointerEvents:'none'});host.append(output);document.body.append(host);
 let bounds;
 try{bounds=artwork.getBBox();}finally{host.remove();}
 const background=pages[page].backgroundImage;
 if(background){
  const paper=pageBox();
  const minX=bounds.width||bounds.height?Math.min(bounds.x,paper.x):paper.x;
  const minY=bounds.width||bounds.height?Math.min(bounds.y,paper.y):paper.y;
  bounds={x:minX,y:minY,width:Math.max(bounds.x+bounds.width,paper.x+paper.width)-minX,height:Math.max(bounds.y+bounds.height,paper.y+paper.height)-minY};
  output.insertBefore(svg('image',{...paper,href:background,preserveAspectRatio:'xMidYMid meet'}),artwork);
 }
 const padding=24;
 const width=Math.ceil(Math.max(1,bounds.width)+padding*2),height=Math.ceil(Math.max(1,bounds.height)+padding*2);
 output.setAttribute('viewBox',[bounds.x-padding,bounds.y-padding,width,height].join(' '));
 output.setAttribute('width',width);output.setAttribute('height',height);
 output.prepend(svg('rect',{x:bounds.x-padding,y:bounds.y-padding,width,height,fill:pages[page].background||getComputedStyle(document.documentElement).getPropertyValue('--canvas').trim()||'#ffffff'}));
 return new XMLSerializer().serializeToString(output);
}
function exportOptions(){
 const choices=['AdigunDrawSheet JSON','SVG','PNG','JPEG','PDF','HTML','URL'];
 const format=property('Format',choices);
 const download=button('Download',()=>{
  const action=actions['Export as / '+format.lastChild.value];
  $('dialog').close();action();
 });
 dialog('Export',[format,download]);
}
function downloadSvg(){
 downloadBlob(buildStandaloneSvg(),'image/svg+xml','.svg');
}
function standalonePage(){
 const output=document.implementation.createHTMLDocument($('title').value);
 output.documentElement.lang=document.documentElement.lang||'en';
 const metadata=output.createElement('meta');
 metadata.setAttribute('charset','utf-8');output.head.prepend(metadata);
 const viewport=output.createElement('meta');
 viewport.name='viewport';viewport.content='width=device-width, initial-scale=1';output.head.append(viewport);
 const {paper='A4',orientation='Portrait'}=pages[page];
 const allowedPaper=['A4','A3','Letter','Legal'];
 const size=allowedPaper.includes(paper)?paper:'auto';
 const direction=orientation==='Landscape'?'landscape':'portrait';
 const style=output.createElement('style');
 style.textContent=`body{margin:0;padding:24px;font:16px system-ui}main{display:grid;place-items:center}svg{display:block;max-width:100%;height:auto}@page{size:${size==='auto'?'auto':size+' '+direction};margin:12mm}@media print{body{padding:0}svg{print-color-adjust:exact;max-height:${direction==='landscape'?'165mm':'240mm'};break-inside:avoid}}`;
 output.head.append(style);
 const content=output.createElement('main');
 const image=new DOMParser().parseFromString(buildStandaloneSvg(),'image/svg+xml').documentElement;
 if(image.localName!=='svg')throw new Error('The diagram could not be rendered.');
 content.append(output.importNode(image,true));output.body.append(content);
 return '<!doctype html>'+output.documentElement.outerHTML;
}
function downloadHtml(){downloadBlob(standalonePage(),'text/html;charset=utf-8','.html');}
function iframeMarkup(html,title){
 const frame=make('iframe');
 frame.title=title||'AdigunDrawSheet diagram';
 frame.setAttribute('sandbox','');
 frame.setAttribute('loading','lazy');
 frame.setAttribute('width','100%');
 frame.setAttribute('height','480');
 frame.srcdoc=html;
 return frame.outerHTML;
}
function embedDiagram(kind){
 const area=make('textarea');area.rows=8;area.readOnly=true;area.setAttribute('aria-label','Embed code');
 const status=make('p');status.setAttribute('role','status');
 const copy=button('Copy Code',async()=>{
  try{await navigator.clipboard.writeText(area.value);status.textContent='Embed code copied.';}
  catch{area.focus();area.select();status.textContent='Select and copy the embed code.';}
 });
 try{
  if(kind==='SVG')area.value=buildStandaloneSvg();
  else{
   const html=standalonePage();
   area.value=kind==='IFrame'?iframeMarkup(html,$('title').value):html;
  }
 }catch{status.textContent='This page could not be embedded.';copy.disabled=true;}
 dialog('Embed '+kind,[area,status,copy]);
}
function printDiagram(){
 const preview=document.createElement('iframe');
 preview.title='Print diagram';preview.setAttribute('sandbox','allow-same-origin allow-modals');
 Object.assign(preview.style,{position:'fixed',width:'1px',height:'1px',border:'0',bottom:'0',right:'0',opacity:'0',pointerEvents:'none'});
 preview.onload=()=>{
  const output=preview.contentWindow;
  output.addEventListener('afterprint',()=>preview.remove(),{once:true});
  output.focus();output.print();
 };
 preview.srcdoc=standalonePage();document.body.append(preview);
}
async function renderRaster(){
 const source=URL.createObjectURL(new Blob([buildStandaloneSvg()],{type:'image/svg+xml'}));
 try{
  const image=new Image();image.src=source;await image.decode();
  const scale=Math.min(2,4096/Math.max(image.naturalWidth,image.naturalHeight));
  const raster=make('canvas');
  raster.width=Math.max(1,Math.round(image.naturalWidth*scale));raster.height=Math.max(1,Math.round(image.naturalHeight*scale));
  const context=raster.getContext('2d');if(!context)throw new Error('Canvas rendering unavailable');
  context.drawImage(image,0,0,raster.width,raster.height);return raster;
 }finally{URL.revokeObjectURL(source);}
}
async function encodeRaster(raster,type){
 const blob=await new Promise(resolve=>raster.toBlob(resolve,type,.92));
 if(!blob||blob.type!==type)throw new Error('Requested image format unavailable');
 return blob;
}
async function downloadRaster(type,extension){
 try{downloadBlob(await encodeRaster(await renderRaster(),type),type,extension);}
 catch{if(!$('dialog').open)dialog('Export',[make('p','The page could not be exported as an image.')]);}
}
function pdfWithJpeg(bytes,width,height,pageWidth,pageHeight){
 const encoder=new TextEncoder(),parts=[],offsets=[0];
 let length=0;
 const append=value=>{const data=typeof value==='string'?encoder.encode(value):value;parts.push(data);length+=data.byteLength;};
 const object=(index,body,stream)=>{
  offsets[index]=length;append(index+' 0 obj\n'+body);
  if(stream){append('\nstream\n');append(stream);append('\nendstream');}
  append('\nendobj\n');
 };
 const margin=24,ratio=Math.min((pageWidth-2*margin)/width,(pageHeight-2*margin)/height);
 const w=width*ratio,h=height*ratio;
 const matrix=[w,0,0,h,(pageWidth-w)/2,(pageHeight-h)/2].map(value=>value.toFixed(3)).join(' ');
 const paint=encoder.encode('q\n'+matrix+' cm\n/Artwork Do\nQ');
 append('%PDF-1.4\n');append(Uint8Array.from([37,226,227,207,211,10]));
 object(1,'<< /Type /Catalog /Pages 2 0 R >>');
 object(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 object(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pageWidth.toFixed(3)+' '+pageHeight.toFixed(3)+'] /Resources << /XObject << /Artwork 4 0 R >> >> /Contents 5 0 R >>');
 object(4,'<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.byteLength+' >>',bytes);
 object(5,'<< /Length '+paint.byteLength+' >>',paint);
 const xref=length;
 append('xref\n0 6\n0000000000 65535 f \n');
 for(const offset of offsets.slice(1))append(String(offset).padStart(10,'0')+' 00000 n \n');
 append('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
 return new Blob(parts,{type:'application/pdf'});
}
async function downloadPdf(){
 try{
  const paper=pageBox(),points=72/(25.4*2.5);
  const raster=await renderRaster(),jpg=await encodeRaster(raster,'image/jpeg'),bytes=new Uint8Array(await jpg.arrayBuffer());
  downloadBlob(pdfWithJpeg(bytes,raster.width,raster.height,paper.width*points,paper.height*points),'application/pdf','.pdf');
 }catch{if(!$('dialog').open)dialog('Export',[make('p','The page could not be exported as PDF.')]);}
}
const imageTypes=['image/png','image/jpeg','image/webp'];
function diagramImage(value){
 if(atlassianLegacyImages.has(value))return true;
 return typeof value==='string'&&value.length<=850000&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value);
}
async function makeDiagramImage(file,allowLibrarySvg=false,preservePng=false){
 if((!imageTypes.includes(file.type)&&!(allowLibrarySvg&&file.type==='image/svg+xml'))||file.size>5_000_000)throw new Error('Choose a PNG, JPEG, or WebP image under 5 MB.');
 const source=URL.createObjectURL(file);
 try{
  const image=new Image();image.src=source;await image.decode();
  const width=image.naturalWidth,height=image.naturalHeight;
  if(!width||!height||width*height>36_000_000)throw new Error('The image dimensions are too large.');
  if(preservePng&&file.type==='image/png'&&file.size<600000){
   const data=await new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(reader.error);
    reader.readAsDataURL(file);
   });
   if(diagramImage(data))return {data,width,height};
  }
  const scaled=make('canvas'),context=scaled.getContext('2d');
  if(!context)throw new Error('Image drawing is unavailable.');
  let limit=1400;
  while(limit>=200){
   const ratio=Math.min(1,limit/Math.max(width,height));
   scaled.width=Math.max(1,Math.round(width*ratio));scaled.height=Math.max(1,Math.round(height*ratio));
   context.drawImage(image,0,0,scaled.width,scaled.height);
   const data=scaled.toDataURL('image/webp',.9);
   if(diagramImage(data))return {data,width,height};
   limit=Math.floor(limit*.72);
  }
  throw new Error('This image could not be embedded.');
 }finally{URL.revokeObjectURL(source);}
}
function localImageDialog(title,buttonLabel,complete){
 const file=make('input');file.type='file';file.accept=imageTypes.join(',');file.setAttribute('aria-label','Image file');
 const status=make('p');status.setAttribute('role','status');
 const target=pages[page];
 const add=button(buttonLabel,async()=>{
  const picked=file.files[0];if(!picked)return;
  add.disabled=true;
  try{
   const image=await makeDiagramImage(picked);
   if(!$('dialog').open||!file.isConnected||pages[page]!==target)return;
   complete(image,picked,target);$('dialog').close();
  }catch(error){status.textContent=error.message||'The image could not be opened.';}
  finally{add.disabled=!file.files.length;}
 });
 add.disabled=true;file.onchange=()=>{add.disabled=!file.files.length;status.textContent='';};
 dialog(title,[file,status,add]);file.focus();
}
function insertImage(){
 localImageDialog('Insert Image','Insert',(image,picked)=>{
  const ratio=Math.min(1,300/Math.max(image.width,image.height));
  const name=picked.name.replace(/\.[^.]+$/,'').slice(0,120)||'Image';
  insert(name,350,180,{kind:'Image',image:image.data,width:Math.max(12,image.width*ratio),height:Math.max(12,image.height*ratio),aspectLocked:true});
 });
}
function choosePageImage(){
 localImageDialog('Background Image','Apply',(image,picked,target)=>{
  checkpoint();target.backgroundImage=image.data;render();
 });
}
function validateDiagram(file){
 const source=file?.diagram;
 if(file?.format!==diagramFormat||file.version!==1||typeof source?.title!=='string'||source.title.length>250||
    !Array.isArray(source.pages)||!source.pages.length||source.pages.length>100||
    !Number.isInteger(source.page)||!source.pages[source.page])throw new Error('Choose a valid AdigunDrawSheet diagram.');
 let total=0;
 const color=/^#[0-9a-f]{6}$/i;
 for(const page of source.pages){
  if(typeof page?.name!=='string'||page.name.length>250||!Array.isArray(page.nodes))throw new Error('The file contains an invalid page.');
  const ids=new Set();
  for(const node of page.nodes)if(node?.nodeId!==undefined){
   if(typeof node.nodeId!=='string'||!/^shape-[0-9]+$/.test(node.nodeId)||ids.has(node.nodeId))throw new Error('A page has invalid shape identifiers.');
   ids.add(node.nodeId);
  }
  if(page.edges!==undefined&&(!Array.isArray(page.edges)||page.edges.length>10000||
     page.edges.some(edge=>!edge||edge.from===edge.to||!ids.has(edge.from)||!ids.has(edge.to)||(edge.type!==undefined&&!connectionTypes.includes(edge.type))||(edge.routing!==undefined&&!routingTypes.includes(edge.routing))||(edge.labels!==undefined&&(!Array.isArray(edge.labels)||edge.labels.length!==connectorLabels(edge.paletteKind??edge.relation).length||edge.labels.some(label=>typeof label!=='string'||label.length>200)))||(edge.paletteKind!==undefined&&(!Object.hasOwn(attachablePaletteConnectors,edge.paletteKind)||edge.type!==attachablePaletteConnectors[edge.paletteKind]||edge.routing!==paletteConnectorRouting(edge.paletteKind)))||(edge.relation!==undefined&&(!relationStencil(edge.relation)||edge.routing!==(relationStencil(edge.relation).notation==="crow"?"Entity-Relation":"Straight"))))))
   throw new Error('A page has invalid connectors.');
  if(page.strokes!==undefined&&(!Array.isArray(page.strokes)||page.strokes.length>1000||page.strokes.some(stroke=>
    !stroke||!color.test(stroke.color)||!Number.isFinite(stroke.width)||stroke.width<1||stroke.width>50||
    !Number.isFinite(stroke.opacity)||stroke.opacity<1||stroke.opacity>100||
    !Array.isArray(stroke.points)||stroke.points.length<2||stroke.points.length>2000||
    stroke.points.some(point=>!Array.isArray(point)||point.length!==2||!point.every(Number.isFinite)))))
   throw new Error('A page has invalid freehand strokes.');
  if(page.layers!==undefined&&(!Array.isArray(page.layers)||!page.layers.length||page.layers.length>100||
    page.layers[0]?.id!=='background'||page.layers.some(layer=>!layer||typeof layer.id!=='string'||!/^(background|layer-[0-9]+)$/.test(layer.id)||
      typeof layer.name!=='string'||!layer.name.trim()||layer.name.length>100||typeof layer.visible!=='boolean')||
    new Set(page.layers.map(layer=>layer.id)).size!==page.layers.length))throw new Error('A page has invalid layers.');
  const layerIds=new Set((page.layers||[backgroundLayer]).map(layer=>layer.id));
  if((page.activeLayer!==undefined&&!layerIds.has(page.activeLayer))||
     [...page.nodes,...(Array.isArray(page.strokes)?page.strokes:[])].some(item=>item?.layerId!==undefined&&!layerIds.has(item.layerId)))
    throw new Error('A page refers to an unknown layer.');
  if((page.backgroundImage!==undefined&&!diagramImage(page.backgroundImage))||['background','gridColor'].some(key=>page[key]!==undefined&&!color.test(page[key]))||
    (page.gridSize!==undefined&&(!Number.isFinite(page.gridSize)||page.gridSize<2||page.gridSize>200))||
    ['paperWidth','paperHeight'].some(key=>page[key]!==undefined&&(!Number.isFinite(page[key])||page[key]<25||page[key]>2000)))
   throw new Error('A page has invalid appearance settings.');
  total+=page.nodes.length;
  if(total>5000)throw new Error('This diagram has too many shapes.');
  for(const node of page.nodes){
   if(typeof node?.name!=='string'||node.name.length>10000||typeof node.kind!=='string'||node.kind.length>250||
      !Number.isFinite(node.x)||!Number.isFinite(node.y)||!color.test(node.fill)||
      (node.groupId!==undefined&&(typeof node.groupId!=='string'||!/^group-[0-9]+$/.test(node.groupId)))||
      (node.image!==undefined&&!diagramImage(node.image)&&node.image!==libraryImageEntries.get(node.kind)?.image)||
      (node.tags!==undefined&&(!Array.isArray(node.tags)||node.tags.length>30||node.tags.some(tag=>typeof tag!=='string'||!tag.trim()||tag.length>60)))||
      (node.link!==undefined&&!shapeLink(node.link))||
      (node.tooltip!==undefined&&(typeof node.tooltip!=='string'||node.tooltip.length>1000))||
      (node.data!==undefined&&(!Array.isArray(node.data)||node.data.length>Math.max(40,atlassianDatePickers.get(node.kind)?.parts.length??0)||node.data.some(entry=>!Array.isArray(entry)||entry.length!==2||
        typeof entry[0]!=='string'||!entry[0].trim()||entry[0].length>100||typeof entry[1]!=='string'||entry[1].length>1000)||
        new Set(node.data.map(entry=>entry[0])).size!==node.data.length))||
      (node.table!==undefined&&(!node.table||!Number.isInteger(node.table.columns)||node.table.columns<1||node.table.columns>8||
       !Number.isInteger(node.table.rows)||node.table.rows<1||node.table.rows>8||!Array.isArray(node.table.cells)||
       node.table.cells.length!==node.table.columns*node.table.rows||node.table.cells.some(cell=>typeof cell!=='string'||cell.length>200)))||
      (node.chamfer!==undefined&&(!Number.isFinite(node.chamfer)||node.chamfer<0||node.chamfer>160))||
      ['width','height'].some(key=>node[key]!==undefined&&(!Number.isFinite(node[key])||node[key]<(key==='width'&&mockupMisc.get(node.kind)?.type==='Pin'||key==='height'&&node.kind==='Mockup Misc: Status Indicator'?10:Math.min(12,networkVectorStencils.get(node.kind)?.[key]??12))))||
      (node.gradientDirection!==undefined&&!['South','North','East','West'].includes(node.gradientDirection))||
      ['stroke','gradientColor'].some(key=>node[key]!==undefined&&!color.test(node[key]))||
      (node.text!==undefined&&(!node.text||Array.isArray(node.text)||typeof node.text!=='object'||
       ['Font Color','Background Color','Border Color'].some(key=>node.text[key]!==undefined&&!color.test(node.text[key]))||
       (node.text.Size!==undefined&&(!Number.isFinite(node.text.Size)||node.text.Size<6||node.text.Size>120)))))
    throw new Error('The file contains an invalid shape.');
  }
 }
 // Keep only document data; importing a file never adopts a saved browser document identity.
 return {title:source.title,pages:source.pages,page:source.page,defaultStyle:extractShapeStyle(source.defaultStyle||{})};
}
function replaceDocument(state,id=null,dirty=false){
 restore(state);activeDocumentId=id;past.length=0;future.length=0;$('save').hidden=!dirty;
}
function clearCanvas(){
 additionalSelection.clear();tagFilter=null;
 const current=pages[page];
 if(current.nodes.length||current.edges?.length||current.strokes?.length){
  checkpoint();current.nodes=[];current.edges=[];current.strokes=[];current.seed=false;
 }
 connectionSource=null;freehand=null;selected=null;tab='Diagram';drag=null;
 resetView();
}
function blankDiagram(title='Untitled Diagram'){
 return {title,page:0,pages:[{name:'Page-1',nodes:[],seed:false}]};
}
function closeDiagram(){
 const reset=()=>replaceDocument(blankDiagram());
 if($('save').hidden){reset();return;}
 dialog('Close',[make('p','Save changes before closing this diagram?'),
  button('Save',()=>{$('dialog').close();openSave(false,$('title').value,reset);}),
  button('Discard changes',()=>{$('dialog').close();reset();}),
  button('Cancel',()=>$('dialog').close())
 ]);
}
function newDiagram(){
 const name=property('Name','Untitled Diagram');
 const create=button('Create',()=>{
  const title=name.lastChild.value.trim()||'Untitled Diagram';
  if(!$('save').hidden&&!window.confirm('Create a new diagram and discard unsaved changes?'))return;
  replaceDocument(blankDiagram(title));
  $('dialog').close();
 });
 dialog('New...', [name,create]);name.lastChild.focus();name.lastChild.select();
}
function importPages(state){
 const count=pages.reduce((sum,p)=>sum+p.nodes.length,0)+state.pages.reduce((sum,p)=>sum+p.nodes.length,0);
 if(pages.length+state.pages.length>100||count>5000)throw new Error('Import would exceed 100 pages or 5,000 shapes.');
 const used=new Set(pages.map(p=>p.name));
 for(const next of state.pages){
  const name=next.name;
  let suffix=2;while(used.has(next.name)){next.name=name+' ('+suffix+')';suffix++;}
  used.add(next.name);
 }
 checkpoint();const first=pages.length;pages.push(...state.pages);switchPage(first);
}
function openFromDevice(append=false){
 const picker=make('input');picker.type='file';picker.accept='.json,application/json';picker.setAttribute('aria-label','Diagram file');
 const message=make('p');message.setAttribute('role','status');
 const open=button(append?'Import':'Open',async()=>{
  const file=picker.files[0];if(!file)return;
  open.disabled=true;
  try{
   if(file.size>maxDiagramBytes)throw new Error('Choose a diagram under 2 MB.');
   let data;try{data=JSON.parse(await file.text());}catch{throw new Error('The file is not valid JSON.');}
   const state=validateDiagram(data);
   if(append)importPages(state);
   else{
    if(!$('save').hidden&&!window.confirm('Open this diagram and discard unsaved changes?'))return;
    replaceDocument(state,null,true);
   }
   $('dialog').close();
  }catch(error){message.textContent=error.message;}finally{open.disabled=false;}
 });
 open.disabled=true;picker.onchange=()=>{open.disabled=!picker.files.length;message.textContent='';};
 dialog(append?'Import from Device':'Open from Device',[picker,message,open]);picker.focus();
}
function openSaved(){
 let documents;
 try{documents=localDocuments();}catch{dialog('Open from Browser',[make('p','Saved diagrams could not be read.')]);return;}
 const contents=documents.map(state=>button(state.title,()=>{
  if(!$('save').hidden&&!window.confirm('Open this diagram and discard unsaved changes?'))return;
  replaceDocument(structuredClone(state),state.id);$('dialog').close();
 }));
 dialog('Open from Browser',contents.length?contents:[make('p','No diagrams have been saved.')]);
}

const sharePrefix='#diagram=';
const shareLimit=24000;
function encodedDiagram(state){
 const bytes=new TextEncoder().encode(JSON.stringify({format:diagramFormat,version:1,diagram:state}));
 if(bytes.length>18000)throw new Error('This diagram is too large for a link. Download it as JSON instead.');
 const payload=btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
 return sharePrefix+payload;
}
function decodeShare(hash){
 if(!hash.startsWith(sharePrefix)||hash.length>shareLimit+sharePrefix.length)throw new Error('This is not a supported diagram link.');
 const payload=hash.slice(sharePrefix.length);
 if(!/^[A-Za-z0-9_-]+$/.test(payload))throw new Error('This is not a supported diagram link.');
 let doc;
 try{
  const base=atob(payload.replaceAll('-','+').replaceAll('_','/'));
  doc=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(base,x=>x.charCodeAt(0))));
 }catch{throw new Error('This diagram link could not be read.');}
 return validateDiagram(doc);
}
function shareDiagram(){
 const link=property('Link',''), status=make('p');status.setAttribute('role','status');
 const info=make('p','Anyone with the link can open this diagram snapshot.');
 const copy=button('Copy Link',async()=>{
  try{await navigator.clipboard.writeText(link.lastChild.value);status.textContent='Link copied.';}
  catch{link.lastChild.focus();link.lastChild.select();status.textContent='Select and copy the link.';}
 });
 try{
  const destination=new URL(location.href);
  if(!['http:','https:'].includes(destination.protocol))throw new Error('Use the web workspace to create a share link, or download the diagram as JSON.');
  destination.search='';destination.hash=encodedDiagram(snapshot());
  link.lastChild.value=destination.href;link.lastChild.readOnly=true;
 }catch(error){status.textContent=error.message;copy.disabled=true;link.lastChild.disabled=true;}
 dialog('Share',[info,link,status,copy]);
}
function openFromUrl(){
 const link=property('Link',''),message=make('p');message.setAttribute('role','status');
 link.lastChild.maxLength=shareLimit+2048;
 dialog('Open from URL',[link,message,button('Open',()=>{
  try{
   const current=new URL(location.href),destination=new URL(link.lastChild.value.trim(),current);
   const canonical=path=>path.replace(/index\.html$/,'').replace(/\/$/,'');
   if(destination.origin!==current.origin||canonical(destination.pathname)!==canonical(current.pathname))
    throw new Error('Enter a link to this AdigunDrawSheet workspace.');
   const state=decodeShare(destination.hash);
   if(!$('save').hidden&&!window.confirm('Open this diagram and discard unsaved changes?'))return;
   replaceDocument(state,null,true);$('dialog').close();
  }catch(error){message.textContent=error.message;}
 })]);
 link.lastChild.focus();
}
function consumeSharedDiagram(){
 if(!location.hash.startsWith(sharePrefix))return;
 const fragment=location.hash;
 historyForLocation();
 try{const state=decodeShare(fragment);if(!$('save').hidden&&!window.confirm('Open this diagram and discard unsaved changes?'))return;replaceDocument(state,null,true);}
 catch(error){dialog('Open from URL',[make('p',error.message)]);}
}
function historyForLocation(){
 try{window.history.replaceState(null,'',location.pathname+location.search);}catch{}
}
$('share').onclick=shareDiagram;
function freehandOptions(){
 const current=freehand||{color:'#22c55e',width:2,opacity:100,erase:false};
 const color=property('Color',current.color),width=property('Width',current.width),opacity=property('Opacity',current.opacity),erase=property('Erase',current.erase);
 for(const [field,min,max] of [[width,1,50],[opacity,1,100]]){field.lastChild.min=min;field.lastChild.max=max;}
 const start=button('Apply',()=>{
  if(!width.lastChild.reportValidity()||!opacity.lastChild.reportValidity())return;
  if(!Number.isFinite(width.lastChild.valueAsNumber)||!Number.isFinite(opacity.lastChild.valueAsNumber))return;
  freehand={color:color.lastChild.value,width:width.lastChild.valueAsNumber,opacity:opacity.lastChild.valueAsNumber,erase:erase.lastChild.checked};
  connectionSource=null;tagFilter=null;selected=null;$('dialog').close();render();canvas.focus();
 });
 const stop=button('Stop Drawing',()=>{freehand=null;$('dialog').close();render();});stop.disabled=!freehand;
 dialog('Freehand',[color,width,opacity,erase,start,stop]);
}
function parseDiagramText(value){
 const lines=value.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
 if(!lines.length)throw new Error('Enter at least one shape label.');
 const labels=[],indices=new Map(),links=[],seen=new Set();
 const hasArrows=lines.some(line=>line.includes('->'));
 for(const [lineIndex,line] of lines.entries()){
  const fields=hasArrows?line.split('->').map(label=>label.trim()):[line];
  if(fields.some(label=>!label||label.length>120))throw new Error('Check the labels on line '+(lineIndex+1)+'.');
  const chain=fields.map(label=>{
   if(hasArrows&&indices.has(label))return indices.get(label);
   const index=labels.push(label)-1;indices.set(label,index);return index;
  });
  if(!hasArrows&&lineIndex)links.push([lineIndex-1,lineIndex]);
  for(let i=1;i<chain.length;i++){
   const from=chain[i-1],to=chain[i],key=from+':'+to;
   if(from!==to&&!seen.has(key)){links.push([from,to]);seen.add(key);}
  }
  if(labels.length>100||links.length>300)throw new Error('Use up to 100 shapes and 300 connections.');
 }
 return {labels,links};
}
function insertDiagramText(value){
 const {labels,links}=parseDiagramText(value),current=pages[page];
 if(current.nodes.length+labels.length>5000)throw new Error('This page would have too many shapes.');
 const bounds=diagramBounds(),x=current.nodes.length?bounds.x+bounds.width+80:100;
 const used=new Set(current.nodes.map(node=>node.nodeId)),layerId=current.activeLayer||'background';
 let index=1;
 const nodes=labels.map(name=>{
  while(used.has('shape-'+index))index++;
  const nodeId='shape-'+index;used.add(nodeId);
  return {kind:'Rounded Rectangle',fill:'#163a32',...structuredClone(defaultStyle),nodeId,layerId,name,x:0,y:0};
 });
 const edges=links.map(([from,to])=>({from:nodes[from].nodeId,to:nodes[to].nodeId,type:'Directional Arrow',routing:'Orthogonal'}));
 const ranks=layoutRanks({edges},nodes),lanes=new Map();
 for(const [i,node] of nodes.entries()){
  const rank=ranks[i],lane=lanes.get(rank)||0;lanes.set(rank,lane+1);
  node.x=x+lane*200;node.y=100+rank*108;
 }
 checkpoint();tagFilter=null;revealActiveLayer(current);current.nodes.push(...nodes);current.edges??=[];current.edges.push(...edges);
 selectShapes(nodes);fitCanvas('Fit Window');
}
function fromTextDialog(){
 const text=make('textarea');text.setAttribute('aria-label','Diagram text');text.rows=7;text.maxLength=18000;text.placeholder='Start -> Review -> Finish';
 const status=make('p');status.setAttribute('role','status');
 const insertButton=button('Insert',()=>{
  try{insertDiagramText(text.value);$('dialog').close();}
  catch(error){status.textContent=error.message;}
 });
 dialog('From Text',[make('p','Enter one step per line or connect labels with ->.'),text,status,insertButton]);text.focus();
}
function csvTable(source){
 const text=source.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
 if(!text.trim())throw new Error('Enter CSV data.');
 const records=[];
 let row=[],field='',quoted=false,closed=false;
 function finishField(){
  if(field.length>200)throw new Error('Each cell can contain up to 200 characters.');
  row.push(field);field='';closed=false;
  if(row.length>8)throw new Error('A table can contain up to 8 columns.');
 }
 function finishRow(){
  finishField();records.push(row);row=[];
  if(records.length>8)throw new Error('A table can contain up to 8 rows.');
 }
 for(let index=0;index<text.length;index++){
  const char=text[index];
  if(quoted){
   if(char==='"'&&text[index+1]==='"'){field+='"';index++;}
   else if(char==='"'){quoted=false;closed=true;}
   else field+=char;
   continue;
  }
  if(char===','){finishField();continue;}
  if(char==='\n'){finishRow();continue;}
  if(closed)throw new Error('A quoted field must end at a comma or a new line.');
  if(char==='"'){
   if(field)throw new Error('Quotes in a field must be enclosed in double quotes.');
   quoted=true;
  }else field+=char;
 }
 if(quoted)throw new Error('A quoted field is missing its closing quote.');
 if(field||closed||row.length||!records.length)finishRow();
 const columns=Math.max(...records.map(record=>record.length)),rows=records.length;
 const cells=records.flatMap(record=>Array.from({length:columns},(_,index)=>record[index]||''));
 return {columns,rows,cells};
}
function insertTable(table){
 const {columns,rows}=table;
 insert(columns+' × '+rows+' Table',350,180,{kind:'Table',width:Math.max(160,columns*84),height:Math.max(64,rows*34),table,aspectLocked:false});
}
function csvDialog(){
 const input=make('textarea');input.rows=7;input.maxLength=18000;input.setAttribute('aria-label','CSV data');
 input.placeholder='Name,Status';
 const status=make('p');status.setAttribute('role','status');
 dialog('CSV',[make('p','Paste comma-separated data to create an editable table of up to 8 rows by 8 columns.'),input,status,button('Insert',()=>{
  try{insertTable(csvTable(input.value));$('dialog').close();}
  catch(error){status.textContent=error.message;}
 })]);
 input.focus();
}
const actions={CSV:csvDialog,'From Text':fromTextDialog,'New Library':newShapeLibrary,'Open Library from / Browser':openBrowserLibrary,'Open Library from / Device':openLibraryFromDevice,'Embed / HTML':()=>embedDiagram('HTML'),'Embed / SVG':()=>embedDiagram('SVG'),'Embed / IFrame':()=>embedDiagram('IFrame'),'Publish / Share link':shareDiagram,'Publish / Portable HTML':downloadHtml,'Export...':exportOptions,Close:closeDiagram,Group:groupSelection,Ungroup:ungroupSelection,Image:insertImage,'Clear Canvas':clearCanvas,'Edit Data':editShapeData,'Edit Tooltip':editShapeTooltip,'Edit Geometry':editShapeGeometry,'Edit Link':editShapeLink,'Edit Style':editShapeStyle,Freehand:freehandOptions,Undo:()=>applyHistoryStep(past,future),Redo:()=>applyHistoryStep(future,past),Delete:deleteShape,Duplicate:duplicateShape,Cut:cutShape,Copy:copyShape,Paste:pasteShape,'Zoom In':()=>changeZoom(zoom*1.2),'Zoom Out':()=>changeZoom(zoom/1.2),'Search Shapes':()=>$('search').focus(),'Keyboard Shortcuts':()=>$('shortcuts').click(),'Save':openSave,'Save as...':()=>openSave(true),'New...':newDiagram,'Make a Copy...':()=>openSave(true,$('title').value+' Copy'),'Open from / Browser':openSaved,'Open from / Device':openFromDevice,'Open from / URL':openFromUrl,'Import from / Device':()=>openFromDevice(true),'Export as / AdigunDrawSheet JSON':downloadDiagram,'Export as / SVG':downloadSvg,'Export as / PDF':downloadPdf,'Export as / HTML':downloadHtml,'Export as / URL':shareDiagram,'Print...':printDiagram,'Export as / PNG':()=>downloadRaster('image/png','.png'),'Export as / JPEG':()=>downloadRaster('image/jpeg','.jpg'),'Open Recent':openSaved,'Share...':()=>$('share').click(),'Rename...':()=>$('title').focus(),'Select Vertices':()=>selectShapes(pages[page].nodes.filter(node=>shapeVisible(node))),'Select All':()=>selectShapes(pages[page].nodes.filter(node=>shapeVisible(node))),'Select None':()=>selectShapes([]),Fullscreen:()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>{});}};
const alignmentModes={Left:['x',0],Center:['x',1],Right:['x',2],Top:['y',0],Middle:['y',1],Bottom:['y',2]};
function alignSelection(mode){
 const shapes=selectedShapes();if(shapes.length<2)return;
 const [axis,anchor]=alignmentModes[mode];
 const anchors=shapes.map(node=>({node,value:alignmentAnchors(node)[axis][anchor]}));
 const locked=anchors.find(item=>item.node.locked);
 const values=anchors.map(item=>item.value);
 const target=locked?.value??(anchor===0?Math.min(...values):anchor===2?Math.max(...values):values.reduce((a,b)=>a+b,0)/values.length);
 const moving=anchors.filter(({node,value})=>!node.locked&&Math.abs(target-value)>1e-8);
 if(!moving.length)return;
 checkpoint();for(const {node,value} of moving)node[axis]+=target-value;render();
}
function distributeSelection(axis){
 const shapes=selectedShapes();
 if(shapes.length<3)return;
 const ordered=shapes.map(node=>({node,bounds:alignmentAnchors(node)[axis]})).sort((a,b)=>a.bounds[0]-b.bounds[0]);
 const first=ordered[0],last=ordered[ordered.length-1],middle=ordered.slice(1,-1);
 if(middle.some(({node})=>node.locked))return;
 const occupied=ordered.reduce((sum,{bounds})=>sum+bounds[2]-bounds[0],0);
 const gap=(last.bounds[2]-first.bounds[0]-occupied)/(ordered.length-1);
 let cursor=first.bounds[2]+gap;
 const displacements=middle.map(({node,bounds})=>{
  const offset=cursor-bounds[0];cursor+=bounds[2]-bounds[0]+gap;return {node,offset};
 });
 if(!displacements.some(({offset})=>Math.abs(offset)>1e-8))return;
 checkpoint();for(const {node,offset} of displacements)node[axis]+=offset;render();
}
for(const mode of Object.keys(alignmentModes))actions['Align / '+mode]=()=>alignSelection(mode);
actions['Distribute / Horizontal']=()=>distributeSelection('x');
actions['Distribute / Vertical']=()=>distributeSelection('y');
const layoutChoices=['Horizontal Flow','Vertical Flow','Circle'];
function layoutRanks(documentPage,nodes){
 const outgoing=new Map(nodes.map(node=>[node,[]]));
 const incoming=new Map(nodes.map(node=>[node,0]));
 const rank=new Map(nodes.map(node=>[node,0]));
 const byId=new Map(nodes.filter(node=>node.nodeId).map(node=>[node.nodeId,node]));
 const bySeed=new Map(nodes.filter(node=>node.seedKey).map(node=>[node.seedKey,node]));
 const links=(documentPage.edges||[]).map(edge=>[byId.get(edge.from),byId.get(edge.to)]);
 if(documentPage.seed)links.push([bySeed.get('gateway'),bySeed.get('service')],[bySeed.get('service'),bySeed.get('database')]);
 for(const [from,to] of links){
  if(!from||!to||from===to)continue;
  outgoing.get(from).push(to);incoming.set(to,incoming.get(to)+1);
 }
 if(!links.some(([from,to])=>from&&to))return nodes.map((_,index)=>index);
 const queue=nodes.filter(node=>!incoming.get(node));
 for(let index=0;index<queue.length;index++){
  const node=queue[index];
  for(const next of outgoing.get(node)){
   rank.set(next,Math.max(rank.get(next),rank.get(node)+1));
   incoming.set(next,incoming.get(next)-1);if(!incoming.get(next))queue.push(next);
  }
 }
 const remaining=nodes.filter(node=>incoming.get(node));
 const tail=Math.max(-1,...queue.map(node=>rank.get(node)))+1;
 remaining.forEach((node,index)=>rank.set(node,tail+index));
 return nodes.map(node=>rank.get(node));
}
function applyLayout(kind){
 const current=pages[page],nodes=current.nodes.filter(node=>!node.locked&&shapeVisible(node,current));
 if(nodes.length<2)return;
 const dx=Math.max(...nodes.map(node=>node.width??160))+55,dy=Math.max(...nodes.map(node=>node.height??64))+50;
 const ranks=kind==='Circle'?[]:layoutRanks(current,nodes);
 const laneCounts=new Map();
 checkpoint();
 nodes.forEach((node,index)=>{
  if(kind==='Circle'){
   const angle=-Math.PI/2+index*Math.PI*2/nodes.length;
   const radius=Math.max(dx,dy)*Math.max(1,nodes.length/(2*Math.PI));
   node.x=70+radius+Math.cos(angle)*radius-(node.width??160)/2;
   node.y=70+radius+Math.sin(angle)*radius;
   return;
  }
  const rank=ranks[index], lane=laneCounts.get(rank)||0;laneCounts.set(rank,lane+1);
  node.x=75+(kind==='Horizontal Flow'?rank:lane)*dx;
  node.y=100+(kind==='Horizontal Flow'?lane:rank)*dy;
 });
 render();
}
function layoutDialog(){
 const layout=property('Layout',layoutChoices);
 dialog('Auto-Layout',[layout,button('Apply',()=>{$('dialog').close();applyLayout(layout.lastChild.value);})]);
}
for(const kind of layoutChoices)actions['Layout / '+kind]=()=>applyLayout(kind);
function editSelection(change){const node=pages[page].nodes[selected];if(!node||node.locked)return;checkpoint();change(node);render();}
function reorderSelection(target){
 const nodes=pages[page].nodes;
 if(!nodes[selected]||nodes[selected].locked)return;
 const to=Math.max(0,Math.min(nodes.length-1,target));
 if(selected===to)return;
 checkpoint();nodes.splice(to,0,nodes.splice(selected,1)[0]);selected=to;render();
}
function lockSelection(){
 const node=pages[page].nodes[selected];if(!node)return;
 checkpoint();node.locked=!node.locked;render();
}
Object.assign(actions,{
 'Lock/Unlock':lockSelection,
 'To Front':()=>reorderSelection(pages[page].nodes.length-1),'To Back':()=>reorderSelection(0),
 'Bring Forward':()=>reorderSelection(selected+1),'Send Backward':()=>reorderSelection(selected-1),
 'Flip Horizontal':()=>editSelection(n=>n.flipX=!n.flipX),'Flip Vertical':()=>editSelection(n=>n.flipY=!n.flipY),
 'Rotate 90°':()=>editSelection(n=>n.angle=((n.angle??0)+90)%360),
 Autosize:()=>editSelection(n=>{n.width=Math.max(96,n.name.length*9+28);n.height=64;})
});
for(const name of toggles)actions[name]=()=>toggle(name);
for(const name of general)actions[name]=()=>insert(name);
for(const name of ['Dark','Light','Automatic'])actions[name]=()=>document.documentElement.classList.toggle('light',name==='Light'||(name==='Automatic'&&matchMedia('(prefers-color-scheme: light)').matches));
function tagsPanel(){
 const current=pages[page],panel=make('div');
 function refresh(){
  panel.replaceChildren();
  const active=current.nodes[selected];
  const tags=[...new Set(current.nodes.flatMap(node=>node.tags||[]))].sort((a,b)=>a.localeCompare(b));
  const filter=make('select');filter.setAttribute('aria-label','Filter by tag');
  const all=make('option','All Shapes');all.value='';filter.append(all);
  for(const tag of tags){const option=make('option',tag);option.value=tag;filter.append(option);}
  filter.value=tagFilter||'';
  const row=make('label');row.className='property';row.append(make('span','Filter by tag'),filter);panel.append(row);
  filter.onchange=()=>{
   tagFilter=filter.value||null;
   if(active&&!shapeVisible(active))selected=null;
   render();refresh();
  };
  if(!active)return;
  const input=make('input');input.placeholder='Tags separated by commas';input.setAttribute('aria-label','Shape tags');input.maxLength=2000;input.value=(active.tags||[]).join(', ');
  const feedback=make('p');feedback.setAttribute('role','status');
  const apply=button('Apply Tags',()=>{
   const next=[...new Set(input.value.split(',').map(tag=>tag.trim()).filter(Boolean))];
   if(next.length>30||next.some(tag=>tag.length>60)){feedback.textContent='Use up to 30 tags of up to 60 characters.';return;}
   if(JSON.stringify(next)!==JSON.stringify(active.tags||[])){checkpoint();active.tags=next;if(tagFilter&&!next.includes(tagFilter))tagFilter=null;render();refresh();}
  });
  panel.append(input,apply,feedback);
 }
 refresh();dialog('Tags',[panel]);
}
function layerPanel(){
 const current=pages[page],panel=make('div'),currentSelection=current.nodes[selected];
 function update(){
  panel.replaceChildren();
  for(const layer of diagramLayers(current)){
   const row=make('div');Object.assign(row.style,{display:'grid',gridTemplateColumns:'auto minmax(65px,1fr) auto auto',alignItems:'center',gap:'6px',marginBottom:'7px'});
   const visibility=make('input');visibility.type='checkbox';visibility.checked=layer.visible;visibility.setAttribute('aria-label','Show '+layer.name);
   visibility.onchange=()=>{
    checkpoint();current.layers??=[{...backgroundLayer}];
    current.layers.find(item=>item.id===layer.id).visible=visibility.checked;
    if(currentSelection&&!layerVisible(currentSelection))selected=null;
    render();update();
   };
   const name=make('input');name.value=layer.name;name.maxLength=100;name.style.minWidth=0;name.setAttribute('aria-label','Layer name');
   name.onchange=()=>{
    const value=name.value.trim();if(!value||value===layer.name){name.value=layer.name;return;}
    checkpoint();current.layers??=[{...backgroundLayer}];current.layers.find(item=>item.id===layer.id).name=value;update();
   };
   const activate=button('Make active',()=>{checkpoint();current.activeLayer=layer.id;update();});
   activate.disabled=(current.activeLayer||'background')===layer.id;
   const move=button('Move selection',()=>{
    const node=current.nodes[selected];if(!node)return;
    checkpoint();node.layerId=layer.id;if(!layerVisible(node))selected=null;render();update();
   });
   move.disabled=!current.nodes[selected]||(current.nodes[selected].layerId||'background')===layer.id;
   row.append(visibility,name,activate,move);panel.append(row);
  }
  const add=button('Add Layer',()=>{
   const layers=diagramLayers(current);if(layers.length>=100)return;
   let i=1;while(layers.some(layer=>layer.id==='layer-'+i))i++;
   checkpoint();current.layers=[...layers,{id:'layer-'+i,name:'Layer '+i,visible:true}];current.activeLayer='layer-'+i;update();
  });add.disabled=diagramLayers(current).length>=100;panel.append(add);
 }
 update();dialog('Layers',[panel]);
}
function outline(){
 const mini=svg('svg',{viewBox:'0 0 900 650',class:'outline-map','aria-label':'Diagram overview'});
 const view=svg('rect',{fill:'none',stroke:'var(--green)','stroke-width':8});
 function update(){
  mini.replaceChildren(...pages[page].nodes.filter(node=>shapeVisible(node)).map(node=>svg('rect',{x:node.x,y:node.y,width:node.width??160,height:node.height??64,rx:6,fill:node.fill,stroke:'var(--line)','stroke-width':4})),view);
  for(const [key,value] of Object.entries({x:pan.x,y:pan.y,width:900/zoom,height:650/zoom}))view.setAttribute(key,value);
 }
 mini.onclick=e=>{
  const matrix=mini.getScreenCTM();
  if(!matrix)return;
  const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
  pan={x:point.x-450/zoom,y:point.y-325/zoom};render();update();
 };
 const controls=make('div');controls.className='outline-controls';
 controls.append(button('Zoom In',()=>{changeZoom(zoom*1.2);update();}),button('Zoom Out',()=>{changeZoom(zoom/1.2);update();}),button('Fit Window',()=>{fitCanvas('Fit Window');update();}));
 update();dialog('Outline',[mini,controls]);
}
function commandSearch(){
 const input=make('input');input.type='search';input.placeholder='Search commands';input.setAttribute('aria-label','Search commands');
 const results=make('div');results.className='command-results';
 const names=new Set();
 function collect(entries){for(const entry of entries)if(Array.isArray(entry))collect(entry.slice(1));else names.add(entry);}
 Object.values(catalog.menus).forEach(collect);
 function update(){
  const query=input.value.trim().toLowerCase();
  results.replaceChildren(...[...names].filter(name=>name.toLowerCase().includes(query)).map(name=>{
   const run=actions[name];const item=button(name,run?()=>{$('dialog').close();run();}:null);item.disabled=!run;return item;
  }));
 }
 input.oninput=update;
 input.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();results.querySelector('button:not(:disabled)')?.focus();}};
 update();dialog('Search',[input,results]);input.focus();
}
const scratch=[];
function scratchpad(){
 const active=pages[page].nodes[selected];
 const add=button('Add Selection',()=>{scratch.push(structuredClone(active));$('dialog').close();scratchpad();});add.disabled=!active;
 const entries=scratch.map(node=>{
  const item=button(node.name,()=>{$('dialog').close();insert(node.name,350,180,{...node,seedKey:undefined,nodeId:undefined});});
  item.prepend(stencilPreview(node.kind));return item;
 });
 const list=make('div');list.className='scratch-list';list.append(...entries);
 dialog('Scratchpad',[add,list]);
}
function pageSetup(){
 const pageData=pages[page];
 const paper=property('Paper Size',['A4','A3','Letter','Legal','Custom']), orientation=property('Orientation',['Portrait','Landscape']);
 paper.lastChild.value=pageData.paper||'A4';orientation.lastChild.value=pageData.orientation||'Portrait';
 dialog('Page Setup...',[paper,orientation,button('Apply',()=>{
  checkpoint();pageData.paper=paper.lastChild.value;pageData.orientation=orientation.lastChild.value;
  $('dialog').close();render();
 })]);
}
Object.assign(actions,{
 Layers:layerPanel,Tags:tagsPanel,Outline:outline,Search:commandSearch,Scratchpad:scratchpad,'Page Setup...':pageSetup,
 'Properties...':()=>dialog('Properties...',[property('Name',$('title').value),make('p','Pages: '+pages.length),make('p','Shapes: '+pages.reduce((n,p)=>n+p.nodes.length,0))]),
 Quickstart:()=>dialog('Quickstart',[make('p','Choose a shape from the sidebar to place it on the canvas. Select a shape to adjust its style in Format.'),make('p','Use the page bar to add or switch pages, and the zoom controls to navigate.')]),
 'About AdigunDrawSheet':()=>dialog('About AdigunDrawSheet',[make('p','AdigunDrawSheet · HB Trading')])
});
let popup=null;
function closePopup(){popup?.parentElement.firstElementChild.setAttribute('aria-expanded','false');popup?.remove();popup=null;}
function entry(item,parent=''){if(Array.isArray(item)&&item.length===1&&actions[item[0]])return entry(item[0]);if(Array.isArray(item)){const d=make('details');d.append(make('summary',item[0]+'  ›'),...item.slice(1).map(child=>entry(child,item[0])));return d;}const run=actions[parent+' / '+item]||actions[item];const b=button(item,run?()=>{closePopup();run();}:null);b.disabled=!run;if(toggles.has(item))b.prepend('✓ ');if(shortcutMap[item])b.append('   '+shortcutMap[item]);return b;}
function openPopup(host,list){const wasOpen=popup?.parentElement===host;closePopup();if(wasOpen)return;popup=make('div');popup.className='popup';popup.append(...list.map(item=>entry(item)));host.append(popup);host.firstElementChild.setAttribute('aria-expanded','true');popup.querySelector('button:not(:disabled),summary')?.focus();}
for(const [name,list] of Object.entries(catalog.menus)){const host=make('div');const trigger=button(name,()=>openPopup(host,list));trigger.setAttribute('aria-expanded','false');host.append(trigger);$('menus').append(host);}
document.addEventListener('click',e=>{if(!e.target.closest('#menus,.popup'))closePopup();});
function focusableMenuItems(level){
 return [...level.children].map(item=>item.matches('details')?item.querySelector(':scope > summary'):item)
  .filter(item=>item&&!item.disabled&&item.getClientRects().length);
}
function moveTopMenu(current,direction,open){
 const siblings=[...$('menus').children];
 const target=siblings[(siblings.indexOf(current)+direction+siblings.length)%siblings.length];
 target.firstElementChild.focus();if(open)target.firstElementChild.click();
}
function menuKeys(event){
 const key=event.key,active=document.activeElement;
 if(key==='Escape'&&freehand&&!$('dialog').open){freehand=null;render();}
 if(key==='Escape'&&connectionSource){connectionSource=null;render();}
 const top=active?.parentElement;
 if(top?.parentElement===$('menus')&&active===top.firstElementChild){
  if(key==='ArrowLeft'||key==='ArrowRight'){event.preventDefault();moveTopMenu(top,key==='ArrowLeft'?-1:1,Boolean(popup));return;}
  if(key==='ArrowDown'||key==='ArrowUp'){
   event.preventDefault();
   if(popup?.parentElement!==top)active.click();
   const items=focusableMenuItems(popup);
   (key==='ArrowDown'?items[0]:items.at(-1))?.focus();return;
  }
 }
 if(!popup)return;
 if(key==='Escape'){
  const nested=active?.closest('details');
  if(nested&&nested.open){event.preventDefault();nested.open=false;nested.querySelector(':scope > summary').focus();return;}
  const owner=popup.parentElement.firstElementChild;closePopup();owner.focus();event.preventDefault();return;
 }
 if(key==='Tab'){closePopup();return;}
 if(!popup.contains(active))return;
 const summary=active.matches('summary'),parent=active.parentElement;
 const level=summary?parent.parentElement:parent;
 if(key==='ArrowDown'||key==='ArrowUp'||key==='Home'||key==='End'){
  const items=focusableMenuItems(level);if(!items.length)return;
  const index=items.indexOf(active),direction=key==='ArrowDown'?1:-1;
  const target=key==='Home'?items[0]:key==='End'?items.at(-1):items[(index+direction+items.length)%items.length];
  event.preventDefault();target?.focus();return;
 }
 if(key==='ArrowRight'||key==='ArrowLeft'){
  event.preventDefault();
  if(key==='ArrowRight'&&summary){parent.open=true;focusableMenuItems(parent).find(item=>item!==active)?.focus();return;}
  if(key==='ArrowLeft'&&parent.matches('details')){
   parent.open=false;parent.querySelector(':scope > summary').focus();return;
  }
  if(key==='ArrowLeft'&&level.matches('details')){
   level.open=false;level.querySelector(':scope > summary').focus();return;
  }
  moveTopMenu(popup.parentElement,key==='ArrowLeft'?-1:1,true);
 }
}
document.addEventListener('keydown',menuKeys);
function table(){const grid=make('div');grid.className='table-picker';for(let i=0;i<64;i++){const x=i%8+1,y=Math.floor(i/8)+1;const b=button(x+' × '+y,()=>{$('dialog').close();insertTable({columns:x,rows:y,cells:Array(x*y).fill('')});},'·');const light=()=>[...grid.children].forEach((c,j)=>c.classList.toggle('lit',j%8<x&&Math.floor(j/8)<y));b.onmouseenter=light;b.onfocus=light;grid.append(b);}dialog('Table',[grid]);}
function control(label,icon,handler){const b=button(label,handler,icon);b.disabled=!handler;$('tools').append(b);return b;}
control('Shapes','◧',()=>toggle('Shapes'));
const zoomList=make('select');zoomList.setAttribute('aria-label','Zoom');for(const n of [25,50,75,100,125,150,200])zoomList.append(make('option',n+'%'));for(const name of ['Fit Window','Page Width'])zoomList.append(make('option',name));zoomList.value='100%';zoomList.onchange=()=>{const value=zoomList.value;if(value.endsWith('%'))changeZoom(parseInt(value,10)/100);else fitCanvas(value);};$('tools').append(zoomList);
const zoomText=make('span','100%');zoomText.id='zoom';zoomText.hidden=true;$('tools').append(zoomText);
function connectionOption(name,key,options){
 const field=property(name,options);
 field.lastChild.value=nextConnection[key];
 dialog(name,[field,button('OK',()=>{nextConnection[key]=field.lastChild.value;$('dialog').close();})]);
}
const tools=[['Zoom In','⊕',actions['Zoom In']],['Zoom Out','⊖',actions['Zoom Out']],['Undo','↶',actions.Undo],['Redo','↷',actions.Redo],['Delete','⌫',actions.Delete],['To Front','▣',actions['To Front']],['To Back','▢',actions['To Back']],['Fill Color','◩',()=>dialog('Fill Color',[property('Fill Color','#163a32')])],['Line Color','╱',()=>dialog('Line Color',[property('Line Color','#7890a8')])],['Shadow','◫',()=>toggle('Shadow')],['Connection Type','→',()=>connectionOption('Connection Type','type',connectionTypes)],['Waypoint Routing','⌝',()=>connectionOption('Waypoint Routing','routing',routingTypes)],['Insert','＋',()=>dialog('Insert',['Rectangle','Ellipse','Rhombus','Text','Image','Template','Mermaid','CSV','From Text'].map(k=>button(k,actions[k]?()=>{$('dialog').close();actions[k]();}:null)).map(b=>{b.disabled=!b.onclick;return b;}))],['Shape Library','◇',()=>toggle('Shapes')],['Connect Shapes','↗',beginConnection],['Table','▦',table],['Freehand','∿',freehandOptions],['Auto-Layout','⋮',layoutDialog],['Fullscreen','⛶',actions.Fullscreen],['Format Panel','◨',()=>toggle('Format Panel')],['Collapse Header','⌃',()=>document.body.classList.toggle('compact')]];
for(const [label,icon,handler] of tools){const item=control(label,icon,handler);if(handler===beginConnection)item.id='connect-shapes';if(handler===freehandOptions)item.id='freehand-tool';}
document.addEventListener('keydown',event=>{
 if(event.code!=='Space'||event.target!==canvas&&event.target!==document.body||$('dialog').open)return;
 event.preventDefault();spacePan=true;canvas.style.cursor='grab';
});
function releaseSpacePan(){spacePan=false;if(drag?.mode!=='pan')canvas.style.cursor=freehand?'crosshair':'';}
document.addEventListener('keyup',event=>{if(event.code==='Space')releaseSpacePan();});
window.addEventListener('blur',releaseSpacePan);
new ResizeObserver(updateRulers).observe(canvas);
document.addEventListener('keydown',e=>{
 if(e.target.matches('input,textarea,select,[contenteditable]')||$('dialog').open)return;
 const mod=e.ctrlKey||e.metaKey;
 const key=e.key.toLowerCase();
 const command=key==='delete'?'Delete':mod?({z:e.shiftKey?'Redo':'Undo',y:'Redo',d:'Duplicate',x:'Cut',c:'Copy',v:'Paste',a:'Select All',g:e.shiftKey?'Ungroup':'Group',l:'Lock/Unlock',e:'Edit Style',m:'Edit Data',p:'Print...',s:e.shiftKey?'Save as...':'Save'})[key]:null;
 if(command){e.preventDefault();actions[command]();}
});
renderLibraries();renderPages();render();consumeSharedDiagram();
window.addEventListener('hashchange',consumeSharedDiagram);

