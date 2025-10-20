// Storage key and seed data
const STORAGE_KEY = 'appsData';
let data = [];

const SEED_DATA = [
	{name:'معلّم.AI', company:'مشروع تعليمي - مجموعة AI', field:'تعليم', free:'مجاني', desc:'أداة تعليمية تفاعلية تعتمد على تقنيات الذكاء الاصطناعي لتوليد محتوى تعليمي مخصص.', site:'https://example.local/maalim-ai'},
	{name:'سوقي', company:'منصة للتجارة', field:'تجارة إلكترونية', free:'غير مجاني', desc:'منصة ذكية لإدارة المتاجر وتحليل المبيعات باستخدام تعلم الآلة.', site:'https://example.local/souqi-ai'},
	{name:'روبوتي', company:'مختبر الروبوتات - SVU', field:'روبوتات', free:'مجاني', desc:'مشروع روبوتي تعليمي لعرض تجارب التحكم والمحاكاة.', site:'https://example.local/roboty'},
	{name:'مترجم فوري', company:'خدمة الترجمة الذكية', field:'تعلم', free:'غير مجاني', desc:'خدمة ترجمة فورية متعددة اللغات مدعومة بنماذج معالجة اللغة.', site:'https://example.local/translator'},
	{name:'محلل نصوص', company:'أدوات NLP', field:'تحليل', free:'مجاني', desc:'أداة لتحليل المشاعر وتصنيف النصوص واستخراج الكيانات.', site:'https://example.local/text-analytics'},
	{name:'مُنشئ صور', company:'Creative Labs', field:'تصميم', free:'غير مجاني', desc:'مولّد صور بالذكاء الاصطناعي لإنشاء صور فنية وإعلانات بسهولة.', site:'https://example.local/image-gen'},
	{name:'مساعد برمجي', company:'DevTools', field:'أدوات تطوير', free:'مجاني', desc:'مساعد برمجي يساعد على اقتراح أكواد وتصحيح الأخطاء لحظيًا.', site:'https://example.local/code-assist'},
	{name:'مخطط دروس', company:'EduTools', field:'تعليم', free:'مجاني', desc:'أداة لإنشاء مخططات دروس ومحتوى صفّي تلقائيًا للمعلمين.', site:'https://example.local/lesson-planner'}
];

// loadData will populate `data` from localStorage or seed data
function loadData(){
	try{
		const raw = localStorage.getItem(STORAGE_KEY);
		if(raw){ data = JSON.parse(raw); }
		else { data = SEED_DATA.slice(); localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
	}catch(e){ data = SEED_DATA.slice(); localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
}

/* Sidebar behavior (migrated from sidebar.js) */
function qs(sel, root=document){ return root.querySelector(sel); }
function qsa(sel, root=document){ return Array.from(root.querySelectorAll(sel)); }

function initSidebar(root=document){
	const sidebar = qs('.sidebar', root);
	const toggle = qs('#sidebarToggle', root);
	const closeBtn = qs('#sidebarClose', root);
	if(!sidebar) return;

	// Toggle for small screens
	if(toggle){ toggle.addEventListener('click', function(){ sidebar.classList.toggle('open'); }); }

	if(closeBtn){ closeBtn.addEventListener('click', function(){ sidebar.classList.remove('open'); }); }

	// Close sidebar when clicking outside on small screens
	document.addEventListener('click', function(e){
		const target = e.target;
		if(window.innerWidth <= 800 && sidebar.classList.contains('open')){
			if(!sidebar.contains(target) && !target.closest('#sidebarToggle')){ sidebar.classList.remove('open'); }
		}
	});

	// Ensure sidebar visible on larger screens
	window.addEventListener('resize', function(){ if(window.innerWidth > 800){ sidebar.classList.remove('open'); } });
}

$(document).ready(function(){
	// initialize sidebar behavior
	if(typeof initSidebar === 'function'){ initSidebar(document); }
	// load data first, then render table
	loadData();
	if($('#appsBody').length){ fillTable(); }

	$('#formAdd').on('submit', function(e){
		e.preventDefault();
		const app = {
			name: $('#name').val().trim(),
			company: $('#company').val().trim(),
			site: $('#site').val().trim(),
			free: $('#free').val(),
			field: $('#field').val(),
			desc: $('#desc').val().trim()
		};

		// basic validation
		if(!app.name){ alert('الرجاء إدخال اسم التطبيق'); return; }
		if(!app.company){ alert('الرجاء إدخال اسم الشركة'); return; }

		// build preview content
		const preview = $('#previewContent');
		preview.html(`
			<div class="preview-row"><strong>اسم التطبيق:</strong><div>${escapeHtml(app.name)}</div></div>
			<div class="preview-row"><strong>الشركة:</strong><div>${escapeHtml(app.company)}</div></div>
			<div class="preview-row"><strong>المجال:</strong><div>${escapeHtml(app.field)}</div></div>
			<div class="preview-row"><strong>مجاني/غير مجاني:</strong><div>${escapeHtml(app.free)}</div></div>
			<div class="preview-row"><strong>الموقع:</strong><div><a href="${escapeHtml(app.site)}" target="_blank">${escapeHtml(app.site)}</a></div></div>
			<div class="preview-row"><strong>الشرح:</strong><div>${escapeHtml(app.desc)}</div></div>
		`);

		// show overlay
		$('#previewOverlay').css('display','flex');

		// confirm handler: save to localStorage then redirect to apps list
		$('#confirmSubmit').off('click').on('click', function(){
			try{
				const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
				stored.push(app);
				localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
			}catch(e){
				// fallback: ensure at least current app is stored
				localStorage.setItem(STORAGE_KEY, JSON.stringify([app]));
			}
			$('#previewOverlay').hide();
			window.location.href = 'apps.html';
		});

		// edit handler
		$('#editSubmit').off('click').on('click', function(){
			$('#previewOverlay').hide();
		});
	});

	// loadData will populate `data` from localStorage or seed data
	function loadData(){
		try{
			const raw = localStorage.getItem(STORAGE_KEY);
			if(raw){ data = JSON.parse(raw); }
			else { data = SEED_DATA.slice(); localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
		}catch(e){ data = SEED_DATA.slice(); localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
	}
});

function fillTable(){
	$('#appsBody').empty();
	data.forEach((app, i) => appendRow(app, i));
}

function appendRow(app, i){
	$('#appsBody').append(`
		<tr>
			<td>${app.name}</td>
			<td>${app.company}</td>
			<td>${app.field}</td>
			<td>${app.free}</td>
			<td><button onclick="toggleRow(${i})">إظهار التفاصيل</button></td>
		</tr>
		<tr id="row${i}" class="details-row">
			<td colspan="5" class="details-cell">
				<strong>الوصف:</strong> ${app.desc}<br>
				<strong>الموقع:</strong> <a href="${app.site}" target="_blank">${app.site}</a>
			</td>
		</tr>`);
}

function toggleRow(i){ $('#row'+i).toggle(); }