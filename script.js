// setting the values of search fields based on GET parameters
const urlGetParams = new URLSearchParams(window.location.search);

if (urlGetParams.has('f')) {
  document.getElementById('first').value = urlGetParams.get('f');  
}
if (urlGetParams.has('m')) {
  document.getElementById('middle').value = urlGetParams.get('m');  
}
if (urlGetParams.has('l')) {
  document.getElementById('last').value = urlGetParams.get('l');  
}
if (urlGetParams.has('n')) {
  document.getElementById('num').value = urlGetParams.get('n');  
}

// light / dark theme switch
function switchtheme() {
  const theme = document.documentElement.getAttribute('data-bs-theme') == 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-bs-theme', theme);
  try {localStorage.setItem('namint-theme', theme);} catch (e) {}
}

//export functions
function tableToJson(table) {
  const data = [];
  const headers = Array.from(table.querySelectorAll('th')).map(th => th.textContent);
  const rows = table.querySelectorAll('tbody tr');
  rows.forEach(row => {
    const rowData = {};
    const cells = row.querySelectorAll('td');
    cells.forEach((cell, index) => {
      const link = cell.querySelector('a');
      rowData[headers[index]] = link ? link.getAttribute('href') : cell.textContent.trim();
    });
    data.push(rowData);
  });
  return data;
}

function downloadJSONfile(content, fileName) {
  const blob = new Blob([content], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }, 0);
}

function copylist(list, button) {
  const label = button.textContent;
  navigator.clipboard.writeText([...new Set(list)].join('\n')).then(() => {button.textContent = 'Copied';}, () => {button.textContent = 'Copy failed';});
  setTimeout(() => {button.textContent = label;}, 1500);
}

// input cleaning functions
function clean(value) {
  return value.replace(/[<>"&`\\]/g, '');
}

function cleanlogin(value) {
  return clean(value).replace(/'/g, '');
}

function esc(value) {
  return value.replace(/'/g, '&#39;');
}

// transliteration functions
const trmap = {
  'ł':'l', 'đ':'d', 'ð':'d', 'ø':'o', 'æ':'ae', 'œ':'oe', 'þ':'th', 'ß':'ss', 'ı':'i', '\'':'', '’':'', 'ʼ':'',
  'а':'a', 'б':'b', 'в':'v', 'г':'g', 'ґ':'g', 'д':'d', 'е':'e', 'ё':'e', 'є':'ye', 'ж':'zh', 'з':'z', 'и':'i', 'і':'i', 'ї':'yi', 'й':'y',
  'к':'k', 'л':'l', 'м':'m', 'н':'n', 'о':'o', 'п':'p', 'р':'r', 'с':'s', 'т':'t', 'у':'u', 'ў':'u', 'ф':'f', 'х':'kh', 'ц':'ts', 'ч':'ch',
  'ш':'sh', 'щ':'shch', 'ъ':'', 'ы':'y', 'ь':'', 'э':'e', 'ю':'yu', 'я':'ya'
};

function translit(value) {
  return value.normalize('NFC').toLowerCase().replace(/[^a-z0-9äöü]/g, c => c in trmap ? trmap[c] : c.normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
}

// username rules for disabling imposible values
const loginrules = {
  facebook: /^[a-z0-9.]{1,50}$/,
  x: /^[a-z0-9_]{1,15}$/,
  instagram: /^(?!\.)(?!.*\.\.)[a-z0-9._]{1,30}(?<!\.)$/,
  tiktok: /^[a-z0-9._]{2,24}(?<!\.)$/,
  twitch: /^[a-z0-9_]{1,25}$/,
  bluesky: /^[a-z0-9][a-z0-9-]{1,16}[a-z0-9]$/,
  reddit: /^[a-z0-9_-]{3,20}$/,
  telegram: /^[a-z][a-z0-9_]{3,31}$/,
  youtube: /^[\p{L}\p{N}._-]{3,30}$/u
};

function checklogin(site, value) {
  return loginrules[site].test(value.toLowerCase()) ? '' : ' class="badlogin" title="Such username is not valid on this site"';
}

// combination functions
function addname(value) {
  value = esc(value);
  all += '<tr><td style="width: 25%;">' + value + '</td><td><a href=\'https://www.google.pl/search?q="' + value + '"\' target=_blank><i class="bi-google"></i> name</a></td><td><a href=\'https://www.google.com/search?q="' + value + '"&tbs=itp%3Aface&tbm=isch\' target=_blank><i class="bi-google"></i> <i class="bi bi-person-square"></i></a></td><td><a href=\'https://www.google.pl/search?q="' + value + '"+AND+(%E2%9C%86+OR+%E2%98%8E+OR+%E2%98%8F+OR+%F0%9F%93%B1+OR+%F0%9F%93%9E)\' target=_blank><i class="bi-google"></i> <i class="bi bi-telephone-fill"></i></a></td><td><a href=\'https://www.google.pl/search?q="' + value + '"+AND+(%F0%9F%93%A7+OR+%F0%9F%93%A8+OR+%F0%9F%93%A9+OR+✉)\' target=_blank><i class="bi-google"></i> <i class="bi bi-envelope"></i></a></td><td><a href=\'https://www.google.com/maps/search/"' + value + '"\' target=_blank alt="Search name on Google maps" title="Search name on Google maps"><i class="bi-google"></i><i class="bi bi-map"></i></a></td><td><a href=\'https://www.google.pl/search?q="' + value + '"+ext:pdf\' target=_blank alt="Search name in pdfs with Google" title="Search name in pdfs with Google"><i class="bi-google"></i><i class="bi bi-filetype-pdf"></i></a></td><td><a href=\'https://www.google.pl/search?q="' + value + '"+ext:docx\' target=_blank alt="Search name in docx files with Google" title="Search name in docx files with Google"><i class="bi-google"></i><i class="bi bi-filetype-docx"></i></a></td><td><a href=\'https://www.google.pl/search?q="' + value + '"+ext:xlsx\' target=_blank alt="Search name in xlsx files with Google" title="Search name in xlsx files with Google"><i class="bi-google"></i><i class="bi bi-filetype-xlsx"></i></a></td><td><a href=\'https://www.bing.com/search?q="' + value + '"\' target=_blank>Bing</a></td><td><a href=\'https://yandex.com/search/?text="' + value + '"\' target=_blank>Yandex</a></td><td><a href=\'https://yandex.com/images/search?text="' + value + '"&type=face\' target=_blank>Y <i class="bi bi-person-square"></i></a></td><td><a href=\'https://www.facebook.com/public/' + value + '\' target=_blank><i class="bi-facebook"></i></a></td><td><a href=\'https://x.com/search?q=' + value + '&src=typed_query&f=user\' target=_blank><i class="bi-twitter-x"></i></a></td><td><a href=\'https://www.tiktok.com/search/user?q="' + value + '"\' target=_blank><i class="bi-tiktok"></i></a></td><td><a href=\'https://www.flickr.com/search/people/?username="' + value + '"\' target=_blank alt="Search name on Flickr" title="Search name on Flickr"><i class="bi-camera2"></i></a></td><td><a href=\'https://vk.com/search?c%5Bname%5D=1&c%5Bper_page%5D=40&c%5Bq%5D=' + value + '&c%5Bsection%5D=people\' target=_blank>vk</td><td>';
  if (linum==0) {
    all += '<a href=\'https://www.linkedin.com/pub/dir?firstName=' + esc(f) + '&lastName=' + esc(l) + '&src=typed_query&f=user\' target=_blank><i class="bi-linkedin"></i></a>';
    linum++;
  }
  all += '</td></tr>';
}

function forname(value) {
  if (ornum==0) {ornum++;} else {orname += ' OR ';}
  orname += '"' + esc(value) + '"';
}

function emtools(value) {
  return '<a href=\'https://epieos.com/?q=' + value + '\' target=_blank>Epieos</a><br /><a href=\'https://predictasearch.com/?q=' + value + '\' target=_blank>Predicta Search</a><br /><a href=\'https://www.google.pl/search?q="' + value + '"\' target=_blank><i class="bi-google"></i><i class="bi bi-list-columns-reverse"></i></a> / <a href=\'https://www.google.pl/search?q="' + value + '"&tbm=isch\' target=_blank><i class="bi-google"></i><i class="bi bi-person-square"></i></a><br /><a href=\'https://www.bing.com/search?q="' + value + '"\' target=_blank>Bing</a> / <a href=\'https://yandex.com/search/?text="' + value + '"\' target=_blank>Yandex</a>';
}

function nogh(ghimg){
  ghimg.parentNode.innerHTML='<i class="bi bi-github"></i> N/A';
  return true;
}

function addlogin(value) {
  all += '<tr><td style="width: 35%;">' + value + '</td><td><a href=\'https://www.google.pl/search?q="' + value + '"\' target=_blank>Google</a></td><td><a href=\'https://www.bing.com/search?q="' + value + '"\' target=_blank>Bing</a></td><td><a href=\'https://yandex.com/search/?text="' + value + '"\' target=_blank>Yandex</a></td><td><a href=\'https://www.google.pl/search?q="' + value + '@gmail.com"+OR+"' + value + '@outlook.com"+OR+"' + value + '@icloud.com"+OR+"' + value + '@yahoo.com"+OR+"' + value + '@protonmail.com"\' target=_blank><i class="bi-google"></i> common emails</a></td><td><a' + checklogin('facebook', value) + ' href=\'https://www.facebook.com/' + value + '\' target=_blank><i class="bi-facebook"></i></a></td><td><a' + checklogin('x', value) + ' href=\'https://x.com/' + value + '\' target=_blank><i class="bi-twitter-x"></i></a></td><td><a' + checklogin('instagram', value) + ' href=\'https://instagram.com/' + value + '\' target=_blank><i class="bi-instagram"></i></a></td><td><a' + checklogin('tiktok', value) + ' href=\'https://www.tiktok.com/@' + value + '\' target=_blank><i class="bi-tiktok"></i></a></td><td><a' + checklogin('twitch', value) + ' href=\'https://www.twitch.tv/' + value + '\' target=_blank><i class="bi-twitch"></i></a></td><td><a href=\'https://seintpl.github.io/imagstodon/?u=' + value + '\' target=_blank><i class="bi bi-mastodon"></i></a></td><td><a' + checklogin('bluesky', value) + ' href=\'https://bsky.app/profile/' + value + '.bsky.social\' target=_blank><i class="bi-bluesky"></i></a></td><td><a' + checklogin('reddit', value) + ' href=\'https://www.reddit.com/user/' + value + '\' target=_blank><i class="bi-reddit"></i></a></td><td><a' + checklogin('telegram', value) + ' href=\'https://t.me/' + value + '\' target=_blank><i class="bi-telegram"></i></a></td><td><a' + checklogin('youtube', value) + ' href=\'https://www.youtube.com/@' + value + '\' target=_blank><i class="bi-youtube"></i></a></td><td><a href=\'https://whatsmyname.app/?q=' + value + '\' target=_blank>whatsmyname</a></td></tr>';
  loginlist.push(value);
  vg = value + '@gmail.com';
  vo = value + '@outlook.com';
  vi = value + '@' + dom1;
  vy = value + '@' + dom2;
  vh = value + '@' + dom3;
  vm = value + '@' + dom4;
  emall += '<tr><td style="width: 35%; vertical-align: middle;">' + value + '</td><td>' + emtools(vg) + '</td><td>' + emtools(vo) + '</td><td>' + emtools(vi) + '</td><td>' + emtools(vy) + '</td><td>' + emtools(vh) + '</td><td>' + emtools(vm) + '</td></tr>';
  grall += '<tr><td style="width: 35%; vertical-align: middle;">' + value + '</td><td style="vertical-align:middle;"><a href=\'https://github.com/' + value + '\' target=_blank><img src="https://github.com/' + value + '.png" style="width:80px;" onerror="nogh(this.parentNode)" /></a></td><td><img src="https://s.gravatar.com/avatar/' + md5(vg) + '"></td><td><img src="https://s.gravatar.com/avatar/' + md5(vo) + '"></td><td><img src="https://s.gravatar.com/avatar/' + md5(vi) + '"></td><td><img src="https://s.gravatar.com/avatar/' + md5(vy) + '"></td><td><img src="https://s.gravatar.com/avatar/' + md5(vh) + '"></td><td><img src="https://s.gravatar.com/avatar/' + md5(vm) + '"></td></tr>';
  unloginall += '<tr><td style="width: 35%; vertical-align: middle;">' + value + '</td><td><img src="https://unavatar.io/' + value + '" style="width: 200px;"></td></tr>';
  unemailall += '<tr><td style="width: 35%; vertical-align: middle;">' + value + '</td><td><img src="https://unavatar.io/' + vg + '" style="width: 100px;"></td><td><img src="https://unavatar.io/' + vo + '" style="width: 100px;"></td><td><img src="https://unavatar.io/' + vi + '" style="width: 100px;"></td><td><img src="https://unavatar.io/' + vy + '" style="width: 100px;"></td><td><img src="https://unavatar.io/' + vh + '" style="width: 100px;"></td><td><img src="https://unavatar.io/' + vm + '" style="width: 100px;"></td></tr>';
  emaillist.push(vg, vo, vi, vy, vh, vm);
  permall += '<tr><td>' + vg + '</td></tr><tr><td>' + vo + '</td></tr><tr><td>' + vi + '</td></tr><tr><td>' + vy + '</td></tr><tr><td>' + vh + '</td></tr><tr><td>' + vm + '</td></tr><tr></tr>';
}

function addlogins(value) {
  addlogin(value.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u'));
  if (/[äöü]/.test(value)) {addlogin(value.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue'));}
}

function openallfb(a) {
  all += 'window.open(\'https://facebook.com/public/' + a + '\',\'' + a + '\');';
}

function openalltw(a) {
  all += 'window.open(\'https://x.com/search?q=' + a + '&src=typed_query&f=user\',\'' + a + '\');';
}

function openalltt(a) {
  all += 'window.open(\'https://www.tiktok.com/search/user?q=' + a + '\',\'' + a + '\');';
}

function openallfl(a) {
  all += 'window.open(\'https://www.flickr.com/search/people/?username=' + a + '\',\'' + a + '\');';
}

function openallvk(a) {
  all += 'window.open(\'https://vk.com/search?c%5Bname%5D=1&c%5Bper_page%5D=40&c%5Bq%5D=' + a + '&c%5Bsection%5D=people\',\'' + a + '\');';
}

function section(id, title, buttons) {
  return '<div id="' + id + '" class="section" style="padding-top: 10px; font-weight:bold;">' + title + ' <span style="float:right;">' + buttons + ' <button class="btn btn-outline-secondary btn-sm" data-bs-toggle="collapse" data-bs-target="#' + id + '-section" aria-expanded="true" aria-controls="' + id + '-section">Show / hide</button></span></div><div class="collapse show" id="' + id + '-section" style="border: 1px solid var(--bs-border-color); clear: both;">';
}

function mashup() {
  f = clean(document.getElementById("first").value);
  m = clean(document.getElementById("middle").value);
  l = clean(document.getElementById("last").value);
  n = cleanlogin(document.getElementById("num").value);
  dom1 = encodeURI(cleanlogin(document.getElementById("dom1").value));
  dom2 = encodeURI(cleanlogin(document.getElementById("dom2").value));
  dom3 = encodeURI(cleanlogin(document.getElementById("dom3").value));
  dom4 = encodeURI(cleanlogin(document.getElementById("dom4").value));
  if (f==''||l=='') {document.getElementById("namint_result").innerHTML = '<div style="padding-top: 10px; font-weight:bold;">Enter at least first and last name above.</div>';}
  else {
    all = '<div>Jump to: <a class="btn btn-outline-success btn-sm" href="#login">login patterns</a> <a class="btn btn-outline-success btn-sm" href="#email">email search tools</a> <a class="btn btn-outline-success btn-sm" href="#gravatar">avatar search</a> <a class="btn btn-outline-success btn-sm" href="#unavatarlogin">unavatar login search</a> <a class="btn btn-outline-success btn-sm" href="#unavataremail">unavatar email search</a> <a class="btn btn-outline-success btn-sm" href="#permutator">email permutator</a></div>';
    all += section('names', 'Possible name patterns and search links:', '<button class="btn btn-outline-primary btn-sm" onclick="downloadJson(\'names\')">Export to JSON</button>') + '<table class="table" id="names-table"><thead><tr style="display:none;"><th>name</th><th>google</th><th>google_images</th><th>google_phone</th><th>google_email</th><th>google_maps</th><th>google_pdf</th><th>google_docx</th><th>google_xlsx</th><th>bing</th><th>yandex</th><th>yandex_images</th><th>facebook</th><th>x</th><th>tiktok</th><th>flickr</th><th>vk</th><th>other</th></tr></thead><tbody>';
    grall = emall = '<tr><td> </td><td>Github<br />avatar</td><td>Gravatar<br />@gmail.com</td><td>Gravatar<br />@outlook.com</td><td>Gravatar<br />@' + dom1 + '</td><td>Gravatar<br />@' + dom2 + '</td><td>Gravatar<br />@' + dom3 + '</td><td>Gravatar<br />@' + dom4 + '</td></tr>';
    unloginall = '<tr><td>username</td><td>possible avatar (retrieved through unavatar.io)</td></tr>';
    unemailall = '<tr><td>@</td><td>gmail.com</td><td>outlook.com</td><td>' + dom1 + '</td><td>' + dom2 + '</td><td>' + dom3 + '</td><td>' + dom4 + '</td></tr>';
    orname = permall = '';
    loginlist = [];
    emaillist = [];
    ornum = 0;
    linum = 0;
    const p = [];
    const q = [];
    const r = [];
    const s = [];
    p[1] = f + ' ' + l;
    p[2] = f.substr(0,1) + '. ' + l;
    p[3] = l + ' ' + f;
    p[4] = l + ' ' + f.substr(0,1) + '.';
    p.forEach(forname);
    p[5] = l;
    p.forEach(addname);
    if (m.length>0) {
      q[1] = f + ' ' + m + ' ' + l;
      q[2] = f.substr(0,1) + '. ' + m.substr(0,1) + '. ' + l;
      q[3] = f + ' ' + m.substr(0,1) + '. ' + l;
      q[4] = l + ' ' + f + ' ' + m;
      q[5] = l + ' ' + f.substr(0,1) + '. ' + m.substr(0,1) + '.';
      q[6] = m + ' ' + l;
      q.forEach(addname);
      q.forEach(forname);
    }
    all += '<tr><td style="width: 25%; font-weight: bold;">ALL <span title="For FB / X / Tiktok / Flickr / vk links to work properly, allow this site to open new tabs / windows"><i class="bi-info-circle"></i></span></td><td><a href=\'https://www.google.pl/search?q=' + orname + '\' target=_blank><i class="bi-google"></i> names</a></td><td><a href=\'https://www.google.pl/search?q=' + orname + '"&tbs=itp%3Aface&tbm=isch\' target=_blank><i class="bi-google"></i> <i class="bi bi-person-square"></i></a></td><td><a href=\'https://www.google.pl/search?q=(' + orname + ')+AND+(%E2%9C%86+OR+%E2%98%8E+OR+%E2%98%8F+OR+%F0%9F%93%B1+OR+%F0%9F%93%9E)\' target=_blank><i class="bi-google"></i> <i class="bi bi-telephone-fill"></i></a></td><td><a href=\'https://www.google.pl/search?q=(' + orname + ')+AND+(%F0%9F%93%A7+OR+%F0%9F%93%A8+OR+%F0%9F%93%A9+OR+✉)\' target=_blank><i class="bi-google"></i> <i class="bi bi-envelope"></i></a></td><td><a href=\'https://www.google.pl/maps/search/' + orname + '\' target=_blank alt="Search names on Google maps" title="Search names on Google maps"><i class="bi-google"></i><i class="bi bi-map"></i></a></td><td><a href=\'https://www.google.pl/search?q="' + orname + '"+ext:pdf\' target=_blank alt="Search name in pdfs with Google" title="Search name in pdfs with Google"><i class="bi-google"></i><i class="bi bi-filetype-pdf"></i></a></td><td><a href=\'https://www.google.pl/search?q="' + orname + '"+ext:docx\' target=_blank alt="Search name in docx files with Google" title="Search name in docx files with Google"><i class="bi-google"></i><i class="bi bi-filetype-docx"></i></a></td><td><a href=\'https://www.google.pl/search?q="' + orname + '"+ext:xlsx\' target=_blank alt="Search name in xlsx files with Google" title="Search name in xlsx files with Google"><i class="bi-google"></i><i class="bi bi-filetype-xlsx"></i></a></td><td><a href=\'https://www.bing.com/search?q=' + orname + '\' target=_blank>Bing</a></td><td><a href=\'https://yandex.com/search/?text=' + orname + '\' target=_blank>Yandex</a></td><td><a href=\'https://yandex.com/images/search?text=' + orname + '&type=face\' target=_blank>Y <i class="bi bi-person-square"></i></a></td><td><a href=# onclick="';
    const o = p.concat(q).map(a => a.replace(/'/g, '%27'));    
    o.forEach(openallfb);
    all += '"><i class="bi-facebook"></i></a></td><td><a href=# onclick="';
    o.forEach(openalltw);
    all += '"><i class="bi-twitter-x"></i></a></td><td><a href=# onclick="';
    o.forEach(openalltt);
    all += '"><i class="bi-tiktok"></i></a></td><td><a href=# onclick="';
    o.forEach(openallfl);
    all += '" alt="Search name on Flickr" title="Search names on Flickr"><i class="bi-camera2"></i></a></td><td><a href=# onclick="';
    o.forEach(openallvk);
    all += '">vk</a></td><td><a href=\'https://www.google.pl/search?q=' + orname + ' site:pastebin.com\' target=_blank alt="Search names on pastebin" title="Search names on pastebin"><i class="bi bi-file-earmark-binary"></i></a></td></tr>';
    all += '</table></div>' + section('login', 'Possible login patterns and search links:', '<button class="btn btn-outline-primary btn-sm" onclick="copylist(loginlist, this)">Copy all logins</button> <button class="btn btn-outline-primary btn-sm" onclick="downloadJson(\'logins\')">Export to JSON</button>');
    all += '<table class="table" id="logins-table"><thead><tr style="display:none;"><th>login</th><th>google</th><th>bing</th><th>yandex</th><th>common_emails</th><th>facebook</th><th>x</th><th>instagram</th><th>tiktok</th><th>twitch</th><th>mastodon</th><th>bluesky</th><th>reddit</th><th>telegram</th><th>youtube</th><th>whatsmyname</th></tr></thead>';
    f = translit(f);
    m = translit(m);
    l = translit(l);
    r[1] = f.toLowerCase() + '.' + l.toLowerCase();
    r[2] = l.toLowerCase() + '.' + f.toLowerCase();
    r[3] = f.substr(0,1).toLowerCase() + '.' + l.toLowerCase();
    r[4] = l.toLowerCase() + '.' + f.substr(0,1).toLowerCase();
    r[5] = f.toLowerCase() + l.toLowerCase();
    r[6] = l.toLowerCase() + f.toLowerCase();
    r[7] = f.substr(0,1).toLowerCase() + l.toLowerCase();
    r[8] = l.toLowerCase() + f.substr(0,1).toLowerCase();
    r[9] = f.toLowerCase() + l.substr(0,1).toLowerCase();
    r[10] = f.toLowerCase() + '.' + l.substr(0,1).toLowerCase();
    r[11] = f.toLowerCase() + '_' + l.toLowerCase();
    r[12] = l.toLowerCase() + '_' + f.toLowerCase();
    r[13] = f.toLowerCase() + '-' + l.toLowerCase();
    r[14] = l.toLowerCase() + '-' + f.toLowerCase();
    r[15] = f.substr(0,1).toLowerCase() + '_' + l.toLowerCase();
    r[16] = l.toLowerCase() + '_' + f.substr(0,1).toLowerCase();
    r[17] = f.substr(0,1).toLowerCase() + '-' + l.toLowerCase();
    r[18] = l.toLowerCase() + '-' + f.substr(0,1).toLowerCase();
    r[19] = f.toLowerCase();
    r[20] = l.toLowerCase();
    if (n.length>0) {
      r[21] = f.toLowerCase() + '.' + l.toLowerCase() + n;
      r[22] = l.toLowerCase() + '.' + f.toLowerCase() + n;
      r[23] = f.substr(0,1).toLowerCase() + '.' + l.toLowerCase() + n;
      r[24] = l.toLowerCase() + '.' + f.substr(0,1).toLowerCase() + n;
      r[25] = f.toLowerCase() + l.toLowerCase() + n;
      r[26] = l.toLowerCase() + f.toLowerCase() + n;
      r[27] = f.substr(0,1).toLowerCase() + l.toLowerCase() + n;
      r[28] = l.toLowerCase() + f.substr(0,1).toLowerCase() + n;
      r[29] = f.toLowerCase() + l.substr(0,1).toLowerCase() + n;
      r[30] = f.toLowerCase() + '.' + l.substr(0,1).toLowerCase() + n;
      r[31] = f.toLowerCase() + '_' + l.toLowerCase() + n;
      r[32] = l.toLowerCase() + '_' + f.toLowerCase() + n;
      r[33] = f.toLowerCase() + '-' + l.toLowerCase() + n;
      r[34] = l.toLowerCase() + '-' + f.toLowerCase() + n;
      r[35] = f.substr(0,1).toLowerCase() + '_' + l.toLowerCase() + n;
      r[36] = l.toLowerCase() + '_' + f.substr(0,1).toLowerCase() + n;
      r[37] = f.substr(0,1).toLowerCase() + '-' + l.toLowerCase() + n;
      r[38] = l.toLowerCase() + '-' + f.substr(0,1).toLowerCase() + n;
      r[39] = f.toLowerCase() + n;
      r[40] = l.toLowerCase() + n;
    }    
    r.forEach(addlogins);
    if (m.length>0) {
      s[1] = f.toLowerCase() + m.toLowerCase() + l.toLowerCase();
      s[2] = l.toLowerCase() + f.toLowerCase() + m.toLowerCase();
      s[3] = f.toLowerCase() + m.substr(0,1).toLowerCase() + l.toLowerCase();
      s[4] = f.substr(0,1).toLowerCase() + m.substr(0,1).toLowerCase() + l.toLowerCase();
      s[5] = l.toLowerCase() + f.substr(0,1).toLowerCase() + m.substr(0,1).toLowerCase();
      s[6] = m.toLowerCase() + l.toLowerCase();
      s[7] = l.toLowerCase() + m.toLowerCase();
      s[8] = m.toLowerCase();
      if (n.length>0) {
        s[9] = f.toLowerCase() + m.toLowerCase() + l.toLowerCase() + n;
        s[10] = l.toLowerCase() + f.toLowerCase() + m.toLowerCase() + n;
        s[11] = f.toLowerCase() + m.substr(0,1).toLowerCase() + l.toLowerCase() + n;
        s[12] = f.substr(0,1).toLowerCase() + m.substr(0,1).toLowerCase() + l.toLowerCase() + n;
        s[13] = l.toLowerCase() + f.substr(0,1).toLowerCase() + m.substr(0,1).toLowerCase() + n;
        s[14] = m.toLowerCase() + l.toLowerCase() + n;
        s[15] = l.toLowerCase() + m.toLowerCase() + n;
        s[16] = m.toLowerCase() + n;     
      }
      s.forEach(addlogins);
    }  
    all += '</table></div>' + section('email', 'Search tools for emails:', '') + '<table class="table">';
    all += emall;
    all += '</table></div>' + section('gravatar', 'Avatars and gravatars for different logins:', '') + '<a class="btn btn-success btn-sm" onclick="document.getElementById(\'avatars\').innerHTML = grall">Check Github and Gravatar for possible avatars</a><br />Nothing is sent to Github or Gravatar until you click the button above.<table class="table" id="avatars"><tr><td></td></tr>';
    all += '</table></div>' + section('unavatarlogin', 'Results from unavatar for logins:', '') + '<a class="btn btn-success btn-sm" onclick="document.getElementById(\'unlogin\').innerHTML = unloginall">Check unavatar for possible avatars by login</a><table class="table" id="unlogin"><br />To see possible avatars for logins from <a href="https://unavatar.io">unavatar.io</a>, please click the button below. Remember, unavatar has a limit of <b>300 avatars per 24h</b>, so use this option wisely. :)<br /><b>After clicking, give the page a couple seconds to load the avatars</b><br /> ":-)" avatar means unavatar hasn\'t found any avatar.<tr><td></td></tr>';
    all += '</table></div>' + section('unavataremail', 'Results from unavatar for emails:', '') + '<a class="btn btn-success btn-sm" onclick="document.getElementById(\'unemail\').innerHTML = unemailall">Check unavatar for possible avatars by email</a><table class="table" id="unemail"><br />To see possible avatars for emails from <a href="https://unavatar.io">unavatar.io</a>, please click the button below. Remember, unavatar has a limit of <b>300 avatars per 24h</b>, so use this option wisely. :)<br /><b>After clicking, give the page a couple seconds to load the avatars</b><br /> ":-)" avatar means unavatar hasn\'t found any avatar.<tr><td></td></tr>';
    all += '</table></div>' + section('permutator', 'Email permutator:', '<button class="btn btn-outline-primary btn-sm" onclick="copylist(emaillist, this)">Copy all emails</button>') + '<table class="table">';
    all += permall;
    all += '</table></div>';
    document.getElementById("namint_result").innerHTML = all;
  } 
}

function domdefault() {
  document.getElementById("dom1").value = "icloud.com";
  document.getElementById("dom2").value = "yahoo.com";
  document.getElementById("dom3").value = "hotmail.com";
  document.getElementById("dom4").value = "msn.com";
}

function downloadJson(tablename) {
  const table = document.getElementById(tablename + '-table');
  const json = tableToJson(table);
  const jsonString = JSON.stringify(json, null, 2);
  downloadJSONfile(jsonString, 'NAMINT-' + tablename + '-results.json');
}

// start searching on Enter key pressed
['first', 'middle', 'last', 'num'].forEach(id => {
  document.getElementById(id).addEventListener('keydown', e => {if (e.key == 'Enter' && !e.isComposing) {mashup();}});
});

// start searching at once if 'go' parameter is present
if (urlGetParams.has('go')) {
  mashup();
}
