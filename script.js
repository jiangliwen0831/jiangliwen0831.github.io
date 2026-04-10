/**
 * 个人作品集网站 - 交互脚本
 * 功能：滚动动画、导航高亮、中英文切换、夜间模式、复制功能、二维码浮层、Toast提示等
 */

// ============================================
// 数据定义（中英文双语 - 完整映射）
// ============================================
const contentData = {
    zh: {
        work: [
            {
                company: "上海药明康德新药开发有限公司",
                position: "质量管理工程师",
                date: "2022.07–2024.01",
                details: [
                    "<strong>临床试验质量审计：</strong>依据GLP/CAP合规要求，<strong>独立完成100+项</strong>Ⅰ-Ⅲ期临床试验项目全流程审计与现场核查，按时输出审计报告并同步相关方；累计处理质量问题数十项，开展根本原因分析，确保试验数据真实、完整、可追溯，符合行业通用质量标准与监管要求。",
                    "<strong>质量体系优化建设：</strong>推动所有缺陷项CAPA制定、审核、验证与闭环，<strong>整改完成率100%</strong>；参与试验全流程风险识别与评估，建立风险防控机制；协助CAP、监管机构等内外部检查/审计10+次，负责迎检材料准备、现场配合及问题整改跟踪。",
                    "<strong>体系文件全周期管理：</strong>负责200+份QA体系文件、SOP、风险文档的编制、审核、版本迭代与全生命周期管理；推动文件电子化管理，使文件检索效率提升80%，显著提高体系运行效率。",
                    "<strong>合规培训与团队赋能：</strong>定期组织内部GLP/CAP合规培训，指导初级QA人员快速上手；跟进培训完成率与落地效果，强化团队合规意识，助力部门质量文化建设。"
                ],
                icon: "🏭"
            },
            {
                company: "上海艾尔温生命科技有限公司",
                position: "销售工程师",
                date: "2024.01–2025.08",
                details: [
                    "<strong>市场调研与竞争分析：从0到1</strong>主导多区域市场信息收集与竞争态势分析，针对浙江、北京等地医院样本库及高校项目，系统梳理行业动态、竞品策略及客户需求，为区域市场策略制定提供决策依据。",
                    "<strong>营销目标策划执行：</strong>参与年度营销目标策划，协助商务总监完成区域目标拆解与执行路径设计，建立周复盘机制跟踪进度、协调资源，保障<strong>10余个</strong>项目按节点推进，确保营销计划有效落地。",
                    "<strong>行业会议策划统筹：</strong>策划并统筹<strong>3场</strong>行业会议，独立完成区域内重点客户及经销商的邀请方案、接待流程设计及现场对接，结合技术宣讲强化品牌核心优势，提升活动转化效果。",
                    "<strong>重大项目全周期跟进：</strong>全周期跟进<strong>2个百万级项目</strong>，负责需求沟通、商务协调与内部协同推进，统筹论证方案撰写、招标资料整理及验收对接等关键环节；同时跨项目支持标书撰写，保障多个项目投标工作顺利推进，推动项目从意向到落地的闭环管理。",
                    "<strong>区域市场培育积累：</strong>从0到1策划多区域销售网络搭建方案，<strong>自主开发累计80余家</strong>潜在客户，动态更新客户信息与销售进展，系统推进区域市场资质与业绩积累，客户满意度超95%，为区域市场长期发展奠定基础。"
                ],
                icon: "🔬"
            }
        ],
        projects: [
            {
                name: "企业直采设备打包项目",
                role: "负责人",
                date: "2024.02–2025.02",
                description: "对接企业直采需求，完成需求分析、方案定制、商务洽谈及合同条款落实。<br>全流程负责项目执行、交付与验收，顺利完成140万项目落地，客户满意度100%。"
            },
            {
                name: "浙江三甲医院医疗设备打包项目",
                role: "负责人",
                date: "2024.10–2025.08",
                description: "从0到1开发三甲医院客户，对接设备科、采购及合作代理商，建立稳定沟通渠道。<br>持续跟进12个月，完成需求调研、方案沟通、院内论证等全部前期核心工作。<br>前期铺垫与推进为项目顺利中标190万奠定关键基础。"
            }
        ],
       education: [
    {
        school: "上海电力大学",
        degree: "环境化学工程 硕士",
        date: "2019.09–2022.06",
        achievements: [
            {
                text: "发表3篇SCI一区论文",
                papers: [
                    { title: "High-performance BiVO4 photoanodes cocatalyzed with bilayer metal–organic frameworks for photoelectrochemical application", file: "papers/paper1.pdf" },
                    { title: "High-performance bismuth vanadate photoanodes cocatalyzed with nitrogen, sulphur co-doped ferrocobalt-metal organic frameworks thin layer for photoelectrochemical water splitting", file: "papers/paper2.pdf" },
                    { title: "Enhanced reactive oxygen species via in situ producing H2O2 and synchronous catalytic conversion at stable modified copper foam cathode for efficient high-concentration organic wastewater treatment and simultaneous electricity generation", file: "papers/paper3.pdf" }
                ]
            },
            "校优秀学生/干部",
            "进博会志愿者"
        ]
    },
    {
        school: "江汉大学",
        degree: "环境工程 本科",
        date: "2014.09–2018.06",
        achievements: [
            "大学生化学（化工）学术创新成果报告会二等奖",
            "优秀实习生"
        ]
    }
],
        skills: ["英语 CET-6", "精通 Office", "PR", "PS"],
        moreSkills: ["质量管理", "数据分析", "项目管理", "市场调研", "客户关系管理", "竞品分析", "摄影", "游泳", "唱歌"],
        toast: {
            emailCopied: "📧 邮箱已复制",
            phoneCopied: "📱 手机号已复制"
        }
    },
    en: {
        work: [
            {
                company: "WuXi AppTec Co., Ltd.",
                position: "Quality Management Engineer",
                date: "2022.07–2024.01",
                details: [
                    "<strong>Clinical trial quality audit: Independently completed</strong> full-process audit and on-site inspection for <strong>100+</strong> Phase I-III clinical trial projects in compliance with GLP/CAP requirements, delivered audit reports on time; analyzed root causes of dozens of quality issues to ensure data authenticity, completeness and traceability.",
                    "<strong>Quality system optimization: </strong>Drove CAPA formulation, review, verification and closure for all defect items with <strong>100% completion rate</strong>; participated in risk identification and assessment throughout the trial process; assisted in 10+ internal/external inspections and audits.",
                    "<strong>Document lifecycle management: </strong>Responsible for drafting, reviewing, iterating and lifecycle management of 200+ QA system documents, SOPs and risk documents; promoted electronic document management, improving document retrieval efficiency by 80%.",
                    "<strong>Compliance training and team empowerment: </strong>Organized internal GLP/CAP compliance trainings regularly, mentored junior QA staff; tracked training completion rates and effectiveness, strengthened team compliance awareness."
                ],
                icon: "🏭"
            },
            {
                company: "Shanghai iKelvin Biotechnology Co.,Ltd.",
                position: "Sales Engineer",
                date: "2024.01–2025.08",
                details: [
                    "<strong>Market research & competitive analysis: </strong>Led multi-region market information collection and competitive analysis <strong>from 0 to 1</strong>, systematically analyzed industry trends, competitor strategies and customer needs for hospital biobanks and university projects in Zhejiang and Beijing.",
                    "<strong>Marketing planning & execution: </strong>Participated in annual marketing target planning, assisted in regional target breakdown and execution path design, tracked progress and coordinated resources for <strong>10+ key projects</strong>.",
                    "<strong>Industry conference planning: </strong>Planned and coordinated <strong>3</strong> industry conferences, independently designed invitation plans and reception processes for key clients and distributors, enhanced brand advantages through technical presentations.",
                    "<strong>Major project follow-up: </strong>Full-cycle follow-up for <strong>2 million-level projects</strong>, responsible for needs communication, business coordination, proposal writing, bid document preparation and acceptance coordination.",
                    "<strong>Regional market cultivation: </strong>Planned multi-region sales network development from 0 to 1, <strong>independently developed 80+ potential clients</strong>, dynamically updated customer information, achieved customer satisfaction over 95%."
                ],
                icon: "🔬"
            }
        ],
        projects: [
            {
                name: "Enterprise Direct Procurement Equipment Project",
                role: "Project Leader",
                date: "2024.02–2025.02",
                description: "Managed enterprise direct procurement needs, completed requirements analysis, solution customization, business negotiation and contract terms implementation. <br>Led project execution, delivery and acceptance, successfully delivered 1.4M project with 100% customer satisfaction."
            },
            {
                name: "Zhejiang Tertiary Hospital Medical Equipment Project",
                role: "Project Leader",
                date: "2024.10–2025.08",
                description: "Developed tertiary hospital client from 0 to 1, established stable communication channels with equipment department, procurement and partner agents. <br>Followed up for 12 months, completed all preliminary core work including needs research, solution communication and in-hospital demonstration. <br>Laid critical foundation for 1.9M project bid success."
            }
        ],
        education: [
    {
        school: "Shanghai University of Electric Power",
        degree: "M.S. Environmental Chemical Engineering",
        date: "2019.09–2022.06",
        achievements: [
            {
                text: "Published 3 SCI Q1 papers",   // 注意这里是对象格式
                papers: [
                    { title: "High-performance BiVO4 photoanodes cocatalyzed with bilayer metal–organic frameworks for photoelectrochemical application", file: "papers/paper1.pdf" },
                    { title: "High-performance bismuth vanadate photoanodes cocatalyzed with nitrogen, sulphur co-doped ferrocobalt-metal organic frameworks thin layer for photoelectrochemical water splitting", file: "papers/paper2.pdf" },
                    { title: "Enhanced reactive oxygen species via in situ producing H2O2 and synchronous catalytic conversion at stable modified copper foam cathode for efficient high-concentration organic wastewater treatment and simultaneous electricity generation", file: "papers/paper3.pdf" }
                ]
            },
            "Outstanding Student/Cadre",
            "CIIE Volunteer"]
            },
            {
                school: "Jianghan University",
                degree: "B.S. Environmental Engineering",
                date: "2014.09–2018.06",
                achievements: ["2nd Prize in University Chemistry Academic Innovation Achievement Report", "Outstanding Intern"]
            }
        ],
        skills: ["CET-6", "Advanced Office", "PR", "PS"],
        moreSkills: ["Quality Management", "Data Analysis", "Project Management", "Market Research", "CRM", "Competitive Analysis", "Photography", "Swimming", "Singing"],
        toast: {
            emailCopied: "📧 Email copied",
            phoneCopied: "📱 Phone number copied"
        }
    }
};

// ============================================
// 全局变量
// ============================================
let currentLang = 'zh';
let observer = null;
let sectionObserver = null;

// ============================================
// Toast提示
// ============================================
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 600);
}

// ============================================
// 夜间模式切换
// ============================================
function initTheme() {
    const themeBtn = document.getElementById('themeToggle');
    if (!themeBtn) return;
    const icon = themeBtn.querySelector('i');
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });
}

// ============================================
// 中英文切换
// ============================================
function updateTextContent() {
    const elements = document.querySelectorAll('[data-zh][data-en]');
    elements.forEach(el => {
        if (currentLang === 'zh') el.textContent = el.getAttribute('data-zh');
        else el.textContent = el.getAttribute('data-en');
    });
    
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (currentLang === 'zh') link.textContent = link.getAttribute('data-zh');
        else link.textContent = link.getAttribute('data-en');
    });
    
    const heroBtn = document.getElementById('exploreBtn');
    if (heroBtn) {
        if (currentLang === 'zh') heroBtn.textContent = heroBtn.getAttribute('data-zh');
        else heroBtn.textContent = heroBtn.getAttribute('data-en');
    }
    
    const moreBtn = document.getElementById('moreSkillsBtn');
    if (moreBtn) {
        if (currentLang === 'zh') moreBtn.innerHTML = (moreBtn.getAttribute('data-zh') || '更多技能') + ' <i class="fas fa-chevron-down"></i>';
        else moreBtn.innerHTML = (moreBtn.getAttribute('data-en') || 'More Skills') + ' <i class="fas fa-chevron-down"></i>';
    }
    
    const footerName = document.getElementById('footerName');
    if (footerName) {
        if (currentLang === 'zh') footerName.textContent = footerName.getAttribute('data-zh');
        else footerName.textContent = footerName.getAttribute('data-en');
    }
    
    if (currentLang === 'en') document.body.classList.add('lang-en');
    else document.body.classList.remove('lang-en');
    
    const nameZh = document.querySelector('.name-zh');
    const nameEn = document.querySelector('.name-en');
    if (nameZh && nameEn) {
        if (currentLang === 'zh') {
            nameZh.style.display = 'block';
            nameEn.style.display = 'none';
        } else {
            nameZh.style.display = 'none';
            nameEn.style.display = 'block';
        }
    }
}

// ============================================
// 渲染动态内容
// ============================================
function renderWork() {
    const container = document.getElementById('workTimeline');
    if (!container) return;
    const data = contentData[currentLang].work;
    container.innerHTML = data.map((item, index) => `
        <div class="timeline-card ${index % 2 === 0 ? 'left' : 'right'}">
            <div class="timeline-date">${item.date}</div>
            <div class="timeline-content">
                <div class="timeline-header"><h3>${item.company}</h3><span class="company-icon">${item.icon}</span></div>
                <div class="subtitle">${item.position}</div>
                <ul>${item.details.map(d => `<li>${d}</li>`).join('')}</ul>
            </div>
        </div>
    `).join('');
}

function renderProjects() {
    const container = document.getElementById('projectTimeline');
    if (!container) return;
    const data = contentData[currentLang].projects;
    container.innerHTML = data.map((item, index) => `
        <div class="timeline-card ${index % 2 === 0 ? 'left' : 'right'}">
            <div class="timeline-date">${item.date}</div>
            <div class="timeline-content">
                <h3>${item.name}</h3>
                <div class="subtitle">${item.role}</div>
                <div class="project-description">
                    ${item.description.split('<br>').map(line => `<p>${line}</p>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

function renderEducation() {
    const container = document.getElementById('educationTimeline');
    if (!container) return;
    const data = contentData[currentLang].education;
    
    container.innerHTML = data.map(item => {
        let achievementsHtml = '';
        item.achievements.forEach(ach => {
            if (typeof ach === 'object' && ach.papers) {
                // 带论文列表的成就 - 点击弹出弹窗
                achievementsHtml += `
                    <li class="achievement-paper-trigger" data-papers='${JSON.stringify(ach.papers).replace(/'/g, "&#39;")}'>
                        <span class="achievement-text">${ach.text}</span>
                    </li>
                `;
            } else {
                achievementsHtml += `<li>${ach}</li>`;
            }
        });
        
        return `
            <div class="edu-card">
                <div class="edu-date">${item.date}</div>
                <div class="edu-content">
                    <h3>${item.school}</h3>
                    <div class="edu-degree">${item.degree}</div>
                    <ul class="edu-achievements">
                        ${achievementsHtml}
                    </ul>
                </div>
            </div>
        `;
    }).join('');
    
    // 绑定论文触发点击事件
    setTimeout(() => {
        document.querySelectorAll('.achievement-paper-trigger').forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.stopPropagation();
                const papersData = JSON.parse(trigger.getAttribute('data-papers'));
                showPaperSelectModal(papersData);
            });
        });
    }, 50);
}

function renderSkills() {
    const container = document.getElementById('skillsCloud');
    if (!container) return;
    const data = contentData[currentLang].skills;
    container.innerHTML = data.map(skill => `<span class="skill-bubble">${skill}</span>`).join('');
    setTimeout(() => {
        document.querySelectorAll('.skill-bubble').forEach(bubble => {
            bubble.style.animation = 'none';
            bubble.offsetHeight;
            bubble.style.animation = null;
        });
    }, 50);
}

function renderMoreSkills() {
    const container = document.getElementById('moreSkillsContent');
    if (!container) return;
    container.innerHTML = contentData[currentLang].moreSkills.map(skill => `<span>${skill}</span>`).join('');
}

function refreshAllContent() {
    renderWork();
    renderProjects();
    renderEducation();
    renderSkills();
    renderMoreSkills();
    updateTextContent();
    if (observer) observer.disconnect();
    if (sectionObserver) sectionObserver.disconnect();
    setupScrollAnimation();
}

function switchLanguage(lang) {
    if (currentLang === lang) return;
    currentLang = lang;
    refreshAllContent();
}

// ============================================
// 滚动动画
// ============================================
function setupScrollAnimation() {
    const animated = [...document.querySelectorAll('.summary-item, .timeline-card, .edu-card, .skill-bubble')];
    observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
    }, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });
    animated.forEach(el => observer.observe(el));
    
    sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
    }, { threshold: 0.15 });
    document.querySelectorAll('section').forEach(section => sectionObserver.observe(section));
}

function setupNavHighlight() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.scrollY + 100;
        sections.forEach(section => {
            if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) current = section.id;
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
        });
    });
}

function setupNavbarScroll() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });
}

function setupScrollIndicator() {
    const indicator = document.getElementById('scrollIndicator');
    if (!indicator) return;
    let scrolled = false;
    window.addEventListener('scroll', () => {
        if (!scrolled && window.scrollY > 10) { scrolled = true; indicator.classList.add('hide'); }
    });
}

function setupCopyFeature() {
    const emailItem = document.querySelector('.contact-item[data-copy="jlw0831@163.com"]');
    const phoneItem = document.querySelector('.contact-item[data-copy="15827607898"]');
    if (emailItem) {
        emailItem.addEventListener('click', async (e) => {
            e.stopPropagation();
            try { await navigator.clipboard.writeText('jlw0831@163.com'); showToast(contentData[currentLang].toast.emailCopied); } catch(err) { console.error(err); }
        });
    }
    if (phoneItem) {
        phoneItem.addEventListener('click', async (e) => {
            e.stopPropagation();
            try { await navigator.clipboard.writeText('15827607898'); showToast(contentData[currentLang].toast.phoneCopied); } catch(err) { console.error(err); }
        });
    }
}

function setupQrcodeModal() {
    const trigger = document.getElementById('wechatTrigger');
    const modal = document.getElementById('qrcodeModal');
    if (trigger && modal) {
        trigger.addEventListener('click', (e) => { e.stopPropagation(); modal.style.display = 'flex'; });
        modal.addEventListener('click', () => { modal.style.display = 'none'; });
    }
}

function setupMoreSkills() {
    const btn = document.getElementById('moreSkillsBtn');
    const content = document.getElementById('moreSkillsContent');
    if (btn && content) {
        btn.addEventListener('click', () => {
            content.classList.toggle('show');
            const icon = btn.querySelector('i');
            if (icon) icon.style.transform = content.classList.contains('show') ? 'rotate(180deg)' : 'rotate(0)';
        });
    }
}

function setupHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => navMenu.classList.toggle('active'));
        document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => navMenu.classList.remove('active')));
    }
}

function setupHeroButton() {
    const btn = document.getElementById('exploreBtn');
    if (btn) btn.addEventListener('click', () => document.getElementById('summary')?.scrollIntoView({ behavior: 'smooth' }));
}

function setupLangToggle() {
    const btn = document.getElementById('langToggle');
    if (btn) btn.addEventListener('click', () => switchLanguage(currentLang === 'zh' ? 'en' : 'zh'));
}

function setupPersonalImage() {
    const img = document.getElementById('personalImage');
    if (img) img.addEventListener('click', () => window.open('#', '_blank'));
}

// ============================================
// 论文选择弹窗函数（新增）
// ============================================
function showPaperSelectModal(papers) {
    const modal = document.getElementById('paperSelectModal');
    const listContainer = document.getElementById('paperSelectList');
    
    if (!modal || !listContainer) return;
    
    const papersHtml = `
        <ul class="paper-list">
            ${papers.map((paper, idx) => `
                <li>
                    <a href="#" class="paper-select-link" data-pdf="${paper.file}">${paper.title}</a>
                </li>
            `).join('')}
        </ul>
    `;
    
    listContainer.innerHTML = papersHtml;
    modal.style.display = 'flex';
    
    document.querySelectorAll('.paper-select-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pdfUrl = link.getAttribute('data-pdf');
            window.open(pdfUrl, '_blank');
        });
    });
}

function closePaperSelectModal() {
    const modal = document.getElementById('paperSelectModal');
    if (modal) modal.style.display = 'none';
}

// ============================================
// 初始化
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderWork();
    renderProjects();
    renderEducation();
    renderSkills();
    renderMoreSkills();
    updateTextContent();
    setupScrollAnimation();
    setupNavHighlight();
    setupNavbarScroll();
    setupScrollIndicator();
    setupCopyFeature();
    setupQrcodeModal();
    setupMoreSkills();
    setupHamburger();
    setupHeroButton();
    setupLangToggle();
    setupPersonalImage();
    
    setTimeout(() => {
        document.querySelectorAll('section, .summary-item').forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 100) el.classList.add('visible');
        });
    }, 100);

    // ========== 论文选择弹窗关闭事件（新增）==========
    const paperModal = document.getElementById('paperSelectModal');
    const paperModalClose = document.getElementById('paperSelectModalClose');
    
    if (paperModal && paperModalClose) {
        paperModalClose.addEventListener('click', closePaperSelectModal);
        paperModal.addEventListener('click', (e) => {
            if (e.target === paperModal) closePaperSelectModal();
        });
    }
});

// ESC 键关闭弹窗
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closePaperSelectModal();
    }
});
