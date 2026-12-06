(() => {
    'use strict';

    const seenKey = 'transmission_start_guide_completed_v1';
    const pages = [
        {title: '从字卡开始', body: '字卡是你预先写好的语句。聊天时，传讯会从可用的字卡中抽取内容。你可以在「设置 → 自定义回复」管理字卡，也可以先用现有素材试聊几句。'},
        {title: '认识首页和消息页', body: '首页放着日程、音乐和其他小应用。「消息」里可以进入单聊、创建梦角或创建群聊。想编辑、收藏或回复一条消息，可以长按气泡查看可用的操作。'},
        {title: '哪些互动会自动发生', body: '梦角主动发消息、邀请游戏或一起听等功能，有各自的触发条件。你可以在「聊天设置」调整节奏和开关，也可以按自己的习惯选用这些功能。'},
        {title: '模拟通话和本地数据', body: '网站内的视频通话是模拟互动。聊天和设置主要保存在当前浏览器中，换设备前可以从「数据管理」导出备份。清空全部数据后，这份说明也会重新出现。'},
        {title: '使用约定与致谢', body: '请尊重原创和其他使用者，遵守本站的非商用约定。原作、二创和参考来源列在「数据管理 → 声明与致谢」，进入后仍可查看。'},
        {title: '确认后进入传讯', body: '请在下方完整输入这句话。'}
    ];
    const pledge = '我绝不盈利、造谣、污蔑或嘲讽，并对自己的使用行为负完全责任';
    let shown = false;

    function show() {
        if (shown || safeGetItem(seenKey) === '1') return;
        const guide = document.getElementById('transmission-guide');
        if (!guide) return;
        const find = selector => guide.querySelector(selector);
        const title = find('#tg-title');
        const body = find('#tg-body');
        const progress = find('progress');
        const number = find('#tg-number');
        const steps = find('#tg-steps');
        const prev = find('#tg-prev');
        const next = find('#tg-next');
        const enter = find('#tg-enter');
        const form = find('form');
        const input = find('#tg-input');
        let page = 0;
        const buttons = pages.map(({title}, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = String(index + 1).padStart(2, '0');
            button.setAttribute('aria-label', '第 ' + (index + 1) + ' 页，' + title);
            button.onclick = () => render(index);
            return button;
        });
        steps.replaceChildren(...buttons);

        function render(index, moveFocus = true) {
            page = index;
            const last = page === pages.length - 1;
            title.textContent = pages[page].title;
            body.textContent = pages[page].body;
            number.textContent = (page + 1) + ' / ' + pages.length;
            progress.max = pages.length;
            progress.value = page + 1;
            prev.disabled = page === 0;
            next.hidden = last;
            enter.hidden = form.hidden = !last;
            buttons.forEach((button, i) => {
                if (i === page) button.setAttribute('aria-current', 'step');
                else button.removeAttribute('aria-current');
            });
            if (moveFocus) title.focus();
        }

        shown = true;
        find('#tg-pledge').textContent = pledge;
        input.value = '';
        enter.disabled = true;
        input.oninput = () => { enter.disabled = input.value !== pledge; };
        guide.addEventListener('cancel', event => event.preventDefault());
        prev.onclick = () => render(page - 1);
        next.onclick = () => render(page + 1);
        form.onsubmit = event => {
            event.preventDefault();
            if (page !== pages.length - 1 || input.value !== pledge) return;
            safeSetItem(seenKey, '1');
            guide.close();
        };

        render(0, false);
        guide.showModal();
        title.focus();
    }

    window.TransmissionGuide = { show };
})();
