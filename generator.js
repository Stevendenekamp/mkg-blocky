export const mkgGenerator = new Blockly.Generator('MKG');

let CURRENT_CONTEXT = 'text';
export function updateContext(ctx){ CURRENT_CONTEXT = ctx; }

function quote(s){ return `"${String(s).replace(/"/g,'""')}"`; }
function ref(key){ return `[${key}]`; }

mkgGenerator.forBlock['mk_if'] = function(block, gen){
  const c = gen.valueToCode(block,'COND',0) || '""';
  const t = gen.valueToCode(block,'THEN',0) || '""';
  const e = gen.valueToCode(block,'ELSE',0) || '""';
  const body = `IF(${c}, ${t}, ${e})`;
  const code = (CURRENT_CONTEXT==='text') ? `{=${body}}` : `=${body}`;
  return [code, 0];
};

mkgGenerator.forBlock['mk_compare'] = function(block, gen){
  const a = gen.valueToCode(block,'A',0) || '""';
  const op = block.getFieldValue('OP');
  const b = gen.valueToCode(block,'B',0) || '""';
  return [`${a} ${op} ${b}`, 0];
};

mkgGenerator.forBlock['mk_logic'] = function(block, gen){
  const l = gen.valueToCode(block,'L',0) || '""';
  const op = block.getFieldValue('OP');
  const r = gen.valueToCode(block,'R',0) || '""';
  return [`${op}(${l},${r})`, 0];
};

mkgGenerator.forBlock['mk_arith'] = function(block, gen){
  const l = gen.valueToCode(block,'L',0) || '0';
  const op = block.getFieldValue('OP');
  const r = gen.valueToCode(block,'R',0) || '0';
  return [`${l} ${op} ${r}`, 0];
};

mkgGenerator.forBlock['mk_text']   = (b)=> [quote(b.getFieldValue('TXT')), 0];
mkgGenerator.forBlock['mk_number'] = (b)=> [String(b.getFieldValue('NUM')), 0];
mkgGenerator.forBlock['mk_newline'] = ()=> [quote('[#]'), 0];
mkgGenerator.forBlock['mk_empty']   = ()=> [quote('[<]'), 0];
mkgGenerator.forBlock['mk_param']   = (b)=> [ref(b.getFieldValue('PARAM')), 0];

mkgGenerator.workspaceToCode = function(workspace){
  const tops = workspace.getTopBlocks(true);
  const parts = [];
  for (const b of tops){
    const t = this.blockToCode(b);
    if (!t) continue;
    parts.push(Array.isArray(t) ? t[0] : t);
  }
  return parts.join('\n');
};