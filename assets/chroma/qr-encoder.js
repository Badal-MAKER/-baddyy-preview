// Autonomous QR Code Model 2, version 1, error correction L, byte mode, mask 0.
// The payload is a stable 15-byte local ticket ID; no attendee data leaves this page.
export function ticketId(seed){
 var hash=2166136261;
 for(var i=0;i<seed.length;i++)hash=Math.imul(hash^seed.charCodeAt(i),16777619)>>>0;
 return 'CHROMA-'+hash.toString(16).toUpperCase().padStart(8,'0');
}
export function qrData(seed){
 var text=ticketId(seed),bits=[];
 function add(value,length){for(var i=length-1;i>=0;i--)bits.push((value>>>i)&1)}
 add(4,4);add(text.length,8);for(var i=0;i<text.length;i++)add(text.charCodeAt(i),8);
 add(0,Math.min(4,152-bits.length));while(bits.length%8)bits.push(0);
 var data=[];for(var i=0;i<bits.length;i+=8){var value=0;for(var j=0;j<8;j++)value=(value<<1)|bits[i+j];data.push(value)}
 while(data.length<19)data.push(data.length%2===1?236:17);
 function mul(a,b){var result=0;for(var i=7;i>=0;i--){result=(result<<1)^((result>>>7)*285);result^=((b>>>i)&1)*a}return result}
 var divisor=[1],power=1;
 for(var i=0;i<7;i++){var next=Array(divisor.length+1).fill(0);for(var j=0;j<divisor.length;j++){next[j]^=divisor[j];next[j+1]^=mul(divisor[j],power)}divisor=next;power=mul(power,2)}
 var remainder=Array(7).fill(0);
 for(var i=0;i<data.length;i++){var factor=data[i]^remainder.shift();remainder.push(0);for(var j=0;j<7;j++)remainder[j]^=mul(divisor[j+1],factor)}
 var codewords=data.concat(remainder),matrix=Array.from({length:21},function(){return Array(21).fill(null)});
 function put(x,y,value){if(x>=0&&x<21&&y>=0&&y<21)matrix[y][x]=value?1:0}
 function finder(cx,cy){for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){var d=Math.max(Math.abs(dx),Math.abs(dy));put(cx+dx,cy+dy,d!==2&&d!==4)}}
 finder(3,3);finder(17,3);finder(3,17);
 for(var i=8;i<=12;i++){put(i,6,i%2===0);put(6,i,i%2===0)}
 var format=8,rem=format;for(var i=0;i<10;i++)rem=(rem<<1)^((rem>>>9)*1335);format=((format<<10)|rem)^21522;
 function formatBit(i){return (format>>>i)&1}
 for(var i=0;i<=5;i++)put(8,i,formatBit(i));put(8,7,formatBit(6));put(8,8,formatBit(7));put(7,8,formatBit(8));
 for(var i=9;i<15;i++)put(14-i,8,formatBit(i));
 for(var i=0;i<8;i++)put(20-i,8,formatBit(i));
 for(var i=8;i<15;i++)put(8,6+i,formatBit(i));put(8,13,1);
 var index=0,up=true;
 for(var right=20;right>=1;right-=2){if(right===6)right=5;for(var vertical=0;vertical<21;vertical++){var y=up?20-vertical:vertical;for(var side=0;side<2;side++){var x=right-side;if(matrix[y][x]!==null)continue;var bit=(codewords[index>>>3]>>>(7-(index&7)))&1;index++;put(x,y,bit^((x+y)%2===0?1:0))}}up=!up}
 return matrix;
}
export function renderQr(svg,seed){
 var data=qrData(seed),payload=ticketId(seed);svg.setAttribute('viewBox','-4 -4 29 29');svg.setAttribute('shape-rendering','crispEdges');svg.dataset.ticketId=payload;
 svg.innerHTML='<title>'+payload+'</title><rect x="-4" y="-4" width="29" height="29" fill="#fff"/>'+data.map(function(row,r){return row.map(function(v,c){return v?'<rect x="'+c+'" y="'+r+'" width="1" height="1" fill="#18182E"/>':''}).join('')}).join('');
}
