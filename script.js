(function(){
const cats = [
      { label: 'كريبات الفرايد تشكين', items: [
        { name: 'كريسبي فريش', en: 'Crispy fresh', price: 135, desc: 'موتزريلا - قطع كريسبي فريش - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'زنجر حار فريش', en: 'Hot zinger fresh', price: 145, desc: 'موتزريلا - قطع زنجر حار - خضار - كاتشب - كابوتشي - مايونيز' },
        { name: 'ميكس كريسبي على زنجر فريش', en: 'Fresh crispy & zinger fresh', price: 140, desc: 'موتزريلا - زنجر حار - كريسبي فريش - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'كريسبي بيج تيستي', en: 'Big tasty crispy', price: 140, desc: 'موتزريلا - قطع كريسبي - صوص البيج تيستي - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'كريسبي كونو', en: 'Cone crispy', price: 140, desc: 'موتزريلا - قطع كريسبي فريش - كونو موتزريلا - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'سوبر كرانشي صوص شيدر', en: 'Super Crunchy Cheddar', price: 150, desc: 'موتزريلا - قطع كريسبي فريش - خضار - صوص شيدر - كابوتشي - كاتشب - مايونيز' },
        { name: 'أباتشي', en: 'Apache CREPE', price: 185, isNew: true, desc: 'موتزريلا - قطع كريسبي فريش - صدور فراخ - برجر بيف - خضار - كابوتشي - صوص شيدر - صوص أمريكان تكساس' },
        { name: 'رانشيز', en: 'Ranches', price: 160, isNew: true, desc: 'موتزريلا - قطع كريسبي فريش - سلامي - كابوتشي - صوص رانش - كاتشب - مايونيز' } ] },
      { label: 'كريبات الفراخ', items: [
        { name: 'كريب عشماوي', en: 'Crepe Ashmawy', price: 145, desc: 'موتزريلا - كريسبي فريش - صدور فراخ - بطاطس - كونو موتزريلا - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'كريب ولعها حار', en: 'Crepe wala3ha', price: 155, desc: 'موتزريلا - زنجر حار - شاورما فراخ - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'ميكس فراخ', en: 'Mix Chicken', price: 130, desc: 'موتزريلا - كريسبي فريش - شاورما فراخ - كاتشب - خضار - كابوتشي - مايونيز' },
        { name: 'ميكس فاهيتا', en: 'Fahita Mix', price: 130, desc: 'موتزريلا - فاهيتا فراخ - هوت دوج - باربيكيو - كاتشب - خضار - كابوتشي - مايونيز' },
        { name: 'ميكس جبن وفراخ', en: 'Mix cheese and chicken', price: 145, desc: 'موتزريلا - قطع كريسبي فريش - صوص شيدر - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'شاورما فراخ جريل', en: 'Chicken Shawarma', price: 135, desc: 'موتزريلا - شاورما فراخ - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'فاهيتا فراخ', en: 'Chicken fahita', price: 135, desc: 'موتزريلا - فاهيتا فراخ - خضار - كابوتشي - كاتشب - مايونيز' },
        { name: 'ميكس لحوم', en: 'Meat Mix', price: 155, desc: 'موتزريلا - هوت دوج - سجق - برجر بيف - خضار - كابوتشي - كاتشب - مايونيز' } ] },
      { label: 'جبنة كريبات خفيفة', items: [
        { name: 'ميكس جبن', en: 'Mix cheese', price: 120, desc: 'موتزريلا - رومي - كيري - صوص شيدر - زيتون - كاتشب - مايونيز' },
        { name: 'بطاطس موتزريلا', en: 'Mozzarella fries', price: 90, desc: 'موتزريلا - بطاطس - خضار - كاتشب - كابوتشي - مايونيز' },
        { name: 'جبن بطاطس', en: 'Fries cheese', price: 105, desc: 'موتزريلا - صوص شدر - بطاطس - كاتشب - كابوتشي - مايونيز' } ] },
      { label: 'وجبات عشماوي', items: [
        { name: 'وجبة 4 قطع', en: 'Meal 4 pieces', price: 150, desc: 'وجبة فراخ 4 قطع' },
        { name: 'وجبة 6 قطع', en: 'Meal 6 pieces', price: 230, desc: 'وجبة فراخ 6 قطع' },
        { name: 'وجبة 8 قطع', en: 'Meal 8 pieces', price: 300, desc: 'وجبة فراخ 8 قطع' } ] }
      ,
      { label: 'ساندوتش', items: [
        { name: 'ساندوتش هامر', en: 'Hammer sandwich', sizes: [{k:'S',v:145},{k:'D',v:200},{k:'T',v:330}], desc: 'قطع الدجاج المقرمش بخلطة عشماوي السرية - جبن شيدر - شرائح بيف مدخن - كابوتشي' },
        { name: 'ساندوتش بيف برجر', en: 'Beef burger sandwich', sizes: [{k:'S',v:150},{k:'D',v:200},{k:'T',v:370}], desc: 'بيف برجر - شرائح بيف مدخن - كابوتشي - صوص تكساس برجر - صوص شيدر' },
        { name: 'ساندوتش أربي جي', en: 'RPG sandwich', sizes: [{k:'D',v:220}], desc: 'قطع الدجاج المقرمش بخلطة عشماوي السرية - بيف برجر - شرائح بيف مدخن - كابوتشي - صوص شيدر - صوص تكساس برجر' } ] },
      { label: 'بيتزا كريب', items: [
        { name: 'بيتزا كريب ميكس فراخ', en: 'Pizza Crepe Mix Chicken', price: 370 },
        { name: 'بيتزا كريب كريسبي', en: 'Crispy Crepe Pizza', price: 360 } ] },
      { label: 'مقبلات', items: [
        { name: 'باكت بطاطس', en: '', price: 25 },
        { name: 'باكت كريسبي صوص شيدر', en: '', price: 100 },
        { name: 'باكت كريسبي صوص بيج تستي', en: '', price: 100 },
        { name: 'باكت كريسبي صوص رانش', en: '', price: 100 } ] },
      { label: 'إضافات', items: [
        { name: 'كونو', en: 'Kono', price: 20 },
        { name: 'بيج تستي', en: 'Big Tasty', price: 20 },
        { name: 'بطاطس', en: 'Potatoes', price: 15 },
        { name: 'صوص رانش', en: 'Ranch sauce', price: 20 },
        { name: 'صوص شيدر', en: 'Cheddar sauce', price: 20 },
        { name: 'بيف مدخن', en: 'Smoked beef', price: 15 },
        { name: 'برجر بيف', en: 'Beef burger', price: 50 },
        { name: 'هوت دوج', en: 'Hot dog', price: 20 },
        { name: 'جبنة كيري', en: 'Kiri cheese', price: 15 },
        { name: 'جبنة رومي', en: 'Roman cheese', price: 15 } ] },
      { label: 'المشروبات', items: [
        { name: 'كولا', en: 'Cola', price: 25 },
        { name: 'مياه', en: 'Water', price: 10 } ] }
    ];
var WHATSAPP = '201002767992'; // رقم واتساب لاستقبال الحجوزات (بالصيغة الدولية بدون +)
var cur = 0;
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function renderTabs(){
  var h='';
  cats.forEach(function(c,i){
    h+='<button type="button" class="tab'+(i===cur?' on':'')+'" data-i="'+i+'">'+esc(c.label)+'</button>';
  });
  document.getElementById('tabs').innerHTML=h;
}
function renderItems(){
  var h='';
  cats[cur].items.forEach(function(it){
    var price;
    if(it.sizes){
      price='<div class="sizes">'+it.sizes.map(function(z){return '<div class="size"><div class="size-k">'+z.k+'</div><div class="size-v">'+z.v+'</div></div>';}).join('')+'</div>';
    } else {
      price='<div class="price">'+it.price+' جنيه</div>';
    }
    h+='<div class="card"><div class="card-top"><div class="card-names"><div class="card-name">'+esc(it.name)+'</div><div class="card-en">'+esc(it.en)+'</div></div>'+price+'</div>'
      +(it.isNew?'<div class="badge-new">جديد</div>':'')
      +(it.desc?'<div class="card-desc">'+esc(it.desc)+'</div>':'')
      +'</div>';
  });
  document.getElementById('items').innerHTML=h;
}
document.getElementById('tabs').addEventListener('click',function(e){
  var b=e.target.closest('button'); if(!b) return;
  cur=+b.getAttribute('data-i'); renderTabs(); renderItems();
});
document.getElementById('cal').addEventListener('change',function(e){
  var v=e.target.value; if(!v) return;
  var p=v.split('-'); document.getElementById('dt').value=p[2]+'/'+p[1]+'/'+p[0];
});
document.getElementById('send').addEventListener('click',function(){
  var g=function(id){return document.getElementById(id).value.trim();};
  var time=g('tm')?(g('tm')+':'+(g('tmm')||'00')+' '+(g('tap')==='am'?'ص':'م')):'';
  var msg='حجز طاولة - عشماوي كريب\nالاسم: '+g('nm')+'\nالموبايل: '+g('ph')+'\nالتاريخ: '+g('dt')+'\nالوقت: '+time+'\nعدد الأفراد: '+g('gs');
  window.open('https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(msg),'_blank');
  document.getElementById('done').hidden=false;
});
renderTabs(); renderItems();
})();
