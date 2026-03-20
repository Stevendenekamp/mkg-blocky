export const toolbox = {
  kind: 'categoryToolbox',
  contents: [
    {kind:'category', name:'Logica', contents:[
      {kind:'block', type:'mk_if'},
      {kind:'block', type:'mk_compare'},
      {kind:'block', type:'mk_logic'}
    ]},
    {kind:'category', name:'Rekenen', contents:[
      {kind:'block', type:'mk_arith'},
      {kind:'block', type:'mk_number'}
    ]},
    {kind:'category', name:'Tekst', contents:[
      {kind:'block', type:'mk_text'},
      {kind:'block', type:'mk_newline'},
      {kind:'block', type:'mk_empty'}
    ]},
    {kind:'category', name:'Velden', contents:[
      {kind:'block', type:'mk_param'}
    ]}
  ]
};

const PARAMS = [
  ['Lengte','Lengte'], 
  ['Breedte','Breedte'], 
  ['Diameter','Diameter'],
  ['Kleur (code)','Kleur#'], 
  ['PRODUCTIE_AANTAL','PRODUCTIE_AANTAL']
];

export function defineBlocks(){
  Blockly.common.defineBlocksWithJsonArray([
    {
      "type":"mk_if",
      "message0":"IF %1 THEN %2 ELSE %3",
      "args0":[
        {"type":"input_value","name":"COND"},
        {"type":"input_value","name":"THEN"},
        {"type":"input_value","name":"ELSE"}
      ],
      "output":"MKG_CODE",
      "colour":210
    },
    {
      "type":"mk_compare",
      "message0":"%1 %2 %3",
      "args0":[
        {"type":"input_value","name":"A","check":"MKG_CODE"},
        {"type":"field_dropdown","name":"OP","options":[
          ["=","="], ["<>","<>"], ["<","<"], ["<=","<="], [">",">"], [">=",">="]
        ]},
        {"type":"input_value","name":"B","check":"MKG_CODE"}
      ],
      "output":"MKG_CODE",
      "colour":210
    },
    {
      "type":"mk_logic",
      "message0":"%1 %2 %3",
      "args0":[
        {"type":"input_value","name":"L","check":"MKG_CODE"},
        {"type":"field_dropdown","name":"OP","options":[["AND","AND"],["OR","OR"]]},
        {"type":"input_value","name":"R","check":"MKG_CODE"}
      ],
      "output":"MKG_CODE",
      "colour":210
    },
    {
      "type":"mk_arith",
      "message0":"%1 %2 %3",
      "args0":[
        {"type":"input_value","name":"L","check":"MKG_CODE"},
        {"type":"field_dropdown","name":"OP","options":[["+","+"],["-","-"],["*","*"],["/","/"]]},
        {"type":"input_value","name":"R","check":"MKG_CODE"}
      ],
      "output":"MKG_CODE",
      "colour":230
    },
    {"type":"mk_text",   "message0":"tekst %1",
      "args0":[{"type":"field_input","name":"TXT","text":"Tekst"}],
      "output":"MKG_CODE","colour":160},
    {"type":"mk_number", "message0":"getal %1",
      "args0":[{"type":"field_number","name":"NUM","value":0}],
      "output":"MKG_CODE","colour":160},
    {"type":"mk_newline","message0":"Nieuwe regel","output":"MKG_CODE","colour":160},
    {"type":"mk_empty",  "message0":"Leeg ( [<] )","output":"MKG_CODE","colour":160},
    {"type":"mk_param",  "message0":"veld %1",
      "args0":[{"type":"field_dropdown","name":"PARAM","options":PARAMS}],
      "output":"MKG_CODE","colour":20}
  ]);
}