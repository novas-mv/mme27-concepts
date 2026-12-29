// The sponsors. Home shows all of them. Exhibitors shows the ones that have a stall. SAMPLE: read from the MME 2026 stage wall, so nobody here is confirmed for 2027. Stall numbers are made up.
// level: main, co, official (a premium sponsor, with a title), event (a partner that helps to run the expo), endorsed. logo: an image path; without one the name is written.
const levels={main:'Main sponsor',co:'Co-sponsor',official:'Official partners',event:'Event partners',endorsed:'Endorsed by'};
const sponsors=[
{level:'main',name:'Gulf Craft Maldives',stall:'B1'},
{level:'co',name:'MTCC',stall:'B5'},
{level:'co',name:'',stall:''},
{level:'official',name:'AS Marine',title:'Official Boat Builder',stall:'B7'},
{level:'official',name:'Honda Marine',title:'Official Marine Engine',stall:'B4',logo:'media/logos/honda-marine.webp'},
{level:'official',name:'Mercury',title:'Official Product',stall:'B8'},
{level:'official',name:'Marine Master',title:'Official Boat Yard',stall:'B11'},
{level:'official',name:'Palm Tree Marine',title:'Official Supplier',stall:'S6'},
{level:'official',name:'Sea Gear',title:'Official Adventure Partner',stall:'S5'},
{level:'official',name:'Ocean',title:'Official Watersports Partner',stall:'S10'},
{level:'official',name:'Maldives State Shipping',title:'Official Logistics Partner',stall:'S16'},
{level:'official',name:'Maldives Ports Limited',title:'Official Port Logistics Partner',stall:'S17'},
{level:'official',name:'Allied Insurance',title:'Official Marine Insurance Partner',stall:'S18'},
{level:'official',name:'',title:'Official Technology Partner'},
{level:'official',name:'',title:'Official Treatment Partner'},
{level:'event',name:'Ooredoo Business',title:'Digital'},{level:'event',name:'Gage',title:'Security'},{level:'event',name:'Asaree Services',title:'Setup'},{level:'event',name:'Maldives Moments',title:'Sound and lights'},{level:'event',name:'Coffee State',title:'Catering'},{level:'event',name:'Fish People',title:'Apparel'},
{level:'endorsed',name:'MATI'},{level:'endorsed',name:'MATATO'},{level:'endorsed',name:'NHGAM'}];
