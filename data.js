// Built by @frenkiofficial — https://github.com/frenkiofficial
const SUPPLIER_DATA = {
  todayLabel: "Dec 23, 2026",
  orders: [
    {id:"PO-3101",supplier:"Harbor Textiles",item:"Linen fabric rolls × 40",qty:40,unit:18.5,status:"In transit",paid:false,ordered:"Dec 16, 2026",eta:"Dec 24, 2026",dueInDays:9},
    {id:"PO-3102",supplier:"North Coffee Roasters",item:"Gayo coffee beans 1 kg × 60",qty:60,unit:9.75,status:"Received",paid:false,ordered:"Dec 10, 2026",eta:"Dec 18, 2026",dueInDays:-2},
    {id:"PO-3103",supplier:"BrightPack Supplies",item:"Shipping boxes × 500",qty:500,unit:0.62,status:"Ordered",paid:false,ordered:"Dec 21, 2026",eta:"Dec 29, 2026",dueInDays:14},
    {id:"PO-3104",supplier:"Glow Beauty Wholesale",item:"Serum bottles × 120",qty:120,unit:4.2,status:"In transit",paid:true,ordered:"Dec 15, 2026",eta:"Dec 23, 2026",dueInDays:0},
    {id:"PO-3105",supplier:"Harbor Textiles",item:"Cotton tote blanks × 200",qty:200,unit:2.35,status:"Received",paid:true,ordered:"Dec 2, 2026",eta:"Dec 9, 2026",dueInDays:-7},
    {id:"PO-3106",supplier:"Pulse Equipment Co.",item:"Yoga mats × 36",qty:36,unit:14,status:"Ordered",paid:false,ordered:"Dec 22, 2026",eta:"Jan 3, 2027",dueInDays:18},
    {id:"PO-3107",supplier:"BrightPack Supplies",item:"Tissue paper packs × 80",qty:80,unit:1.85,status:"Received",paid:false,ordered:"Dec 8, 2026",eta:"Dec 15, 2026",dueInDays:1},
    {id:"PO-3108",supplier:"North Coffee Roasters",item:"Paper cups × 1000",qty:1000,unit:0.11,status:"In transit",paid:false,ordered:"Dec 19, 2026",eta:"Dec 26, 2026",dueInDays:6},
    {id:"PO-3109",supplier:"Glow Beauty Wholesale",item:"Face masks × 240",qty:240,unit:1.6,status:"Draft",paid:false,ordered:"—",eta:"—",dueInDays:30},
    {id:"PO-3110",supplier:"Harbor Textiles",item:"Denim jackets × 24",qty:24,unit:21,status:"Received",paid:false,ordered:"Nov 28, 2026",eta:"Dec 6, 2026",dueInDays:-5}
  ],
  sampleOrder: {id:"PO-3111",supplier:"BrightPack Supplies",item:"Gift wrap rolls × 50",qty:50,unit:1.2,status:"Ordered",paid:false,ordered:"Dec 23, 2026",eta:"Dec 30, 2026",dueInDays:14}
};
