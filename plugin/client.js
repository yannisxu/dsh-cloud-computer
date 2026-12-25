window.__ModuleLoader__.load({
  id: '@dsh-local/view-71f7db8a-23bc-4a29-b6b8-41209df6786b',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useCallback, useEffect, useMemo, useRef, useState } = React;

    const PACKAGE = '@dsh-local/view-71f7db8a-23bc-4a29-b6b8-41209df6786b';
    const PANEL_ID = `${PACKAGE}:workspace`;
    const NS = 'arkCloudAgent';
    const API = {
      status: '/api/ark-cloud-agent/status',
      login: '/api/ark-cloud-agent/login',
      loginStart: '/api/ark-cloud-agent/login/start',
      tasks: '/api/ark-cloud-agent/tasks',
      task: '/api/ark-cloud-agent/task',
      messages: '/api/ark-cloud-agent/messages',
      events: '/api/ark-cloud-agent/events',
    };

    const zh = {
      panelTitle: '云电脑',
      brandHome: '云电脑：回到新对话',
      back: '返回对话',
      workspace: '任务',
      subtitle: '告诉 Agent 你想完成什么，随时查看进展和结果。',
      checking: '正在连接云端 Agent…',
      serviceOk: '已连接',
      serviceDown: '连接异常',
      loginTitle: '登录云电脑',
      loginIntro: '使用飞书登录，查看和管理你的云端任务。',
      loginButton: '使用飞书登录',
      loginWaiting: '请在浏览器中完成飞书授权，此页面会自动更新。',
      loginAgain: '重新打开飞书授权',
      loginTimeout: '等待登录已超时，请重新发起飞书授权。',
      loginPopupBlocked: '浏览器拦截了授权窗口，请允许弹出窗口后重试。',
      openAuthorization: '没有自动打开？点此完成飞书授权',
      serviceUnavailable: '暂时无法连接云端 Agent，请稍后重试。',
      feishuUnavailable: '暂时无法使用飞书登录，请稍后重试。',
      retry: '重试',
      newTask: '新建任务',
      taskList: '任务列表',
      taskCount: '{count} 个任务',
      search: '搜索任务',
      all: '全部',
      queued: '排队中',
      running: '执行中',
      succeeded: '已完成',
      failed: '失败',
      unknown: '未知状态',
      refresh: '刷新任务列表',
      refreshWorkspace: '刷新云电脑',
      refreshWorkspaceHint: '重新连接并刷新全部任务（⌘R）',
      refreshing: '正在刷新…',
      refreshed: '已刷新',
      loadMore: '加载更多',
      loadingMore: '正在加载…',
      noTasks: '还没有任务',
      noTasksIntro: '告诉 Agent 你想完成什么，创建第一个任务。',
      noMatches: '没有匹配的任务',
      clearFilters: '清除筛选',
      untitled: '未命名任务',
      noPrompt: '暂无任务要求',
      selectTask: '选择一个任务',
      selectTaskIntro: '查看任务要求、Agent 进展与回复，或创建一个新任务。',
      detailLoading: '正在读取任务详情…',
      detailError: '任务详情加载失败，请重试。',
      prompt: '任务要求',
      result: 'Agent 回复',
      taskError: '这次任务未能完成',
      taskErrorHint: '你可以稍后重试；如需定位原因，请展开下方“执行 Trace”。',
      repository: '仓库',
      ref: '分支 / Ref',
      createdAt: '创建时间',
      updatedAt: '最后更新',
      providerSession: 'Session ID',
      provider: '执行器',
      taskId: 'Task ID',
      technicalDetails: '技术明细',
      technicalSummary: '任务、时间、消耗与输出结果',
      progress: '任务进展',
      autoUpdate: '自动更新',
      noProgress: '正在等待 Agent 的最新进展…',
      noProgressHint: '进展会自动更新，无需刷新页面。',
      progressQueued: '任务已提交，正在等待 Agent 接收',
      progressProvisioning: '正在准备云端工作环境',
      progressStarted: 'Agent 已开始处理任务',
      progressRetry: '连接暂时波动，正在自动恢复',
      progressReceived: 'Agent 已收到你的任务要求',
      progressRunning: 'Agent 正在处理任务',
      progressTool: 'Agent 正在使用工具推进任务',
      progressMessage: 'Agent 已生成回复',
      progressStopped: '任务已停止',
      progressError: '任务执行遇到问题',
      progressSucceeded: '任务已完成',
      progressFailed: '任务未能完成',
      progressIdle: 'Agent 已完成本轮工作',
      progressWaiting: 'Agent 正在等待下一步',
      events: '执行 Trace',
      eventCount: '{count} 条',
      eventPayload: '事件数据',
      noEvents: '暂无执行 Trace。',
      traceTask: '任务（本轮）',
      traceTime: '时间',
      traceUsage: '消耗',
      traceOutput: '输出结果（本轮）',
      traceDuration: '本轮耗时',
      traceStartedAt: '本轮开始时间',
      traceCompletedAt: '完成时间',
      traceInProgress: '进行中',
      traceToolCalls: '工具调用',
      traceAgentMessages: 'Agent 输出',
      traceTokenNotReported: '本轮模型事件未上报 Token 明细，不估算费用',
      traceInputTokens: '输入 Token',
      traceOutputTokens: '输出 Token',
      traceTotalTokens: '总 Token',
      traceCacheReadTokens: '缓存读取 Token',
      traceNoOutput: '暂无输出结果',
      traceTaskPending: '本轮任务指令正在提交',
      live: 'SSE 实时更新',
      connecting: '正在连接事件流',
      reconnecting: '连接中断，正在恢复',
      polling: '轮询更新中',
      idle: '等待连接',
      justNow: '刚刚',
      minutesAgo: '{count} 分钟前',
      hoursAgo: '{count} 小时前',
      daysAgo: '{count} 天前',
      createTitle: '新建任务',
      createIntro: '描述你的目标，Agent 会接手完成。',
      promptLabel: '你想让 Agent 做什么？（必填）',
      promptPlaceholder: '描述目标、约束和期望结果…',
      titleLabel: '标题（可选）',
      titlePlaceholder: '为任务起一个便于识别的名称',
      moreOptions: '更多设置',
      repoLabel: '仓库 URL（可选）',
      repoPlaceholder: 'https://github.com/acme/repo',
      refLabel: '分支 / Ref（可选）',
      refPlaceholder: 'main',
      characters: '{count} 字',
      cancel: '取消',
      create: '创建任务',
      creating: '正在创建…',
      promptRequired: '请描述你想让 Agent 完成的任务。',
      created: '任务已创建，正在开始跟踪',
      createFailed: '任务创建失败，请稍后重试。',
      requestFailed: '操作未完成，请稍后重试。',
      listFailed: '任务列表刷新失败，将自动重试。',
      user: '用户',
      chatGreeting: '有什么可以帮你？',
      chatIntro: '像平时聊天一样告诉我，我会记住这段对话的上下文。',
      messagePlaceholder: '给云电脑发消息',
      send: '发送',
      sending: '发送中…',
      newChat: '新对话',
      history: '历史对话',
      closeHistory: '收起历史对话',
      thinking: '云电脑正在思考…',
      sendFailed: '消息发送失败，请重试。',
      larkAuthorizationRequired: '创建任务需要完成本人飞书数据授权。请在新窗口打开授权页，完成后返回并点击“授权后重试”；当前消息已保留。',
      openLarkAuthorization: '打开飞书授权',
      retryAfterAuthorization: '授权后重试',
      replyBusy: '请等当前回复完成后再发送。',
      emptyConversation: '选择一段对话，或开始新对话。',
      providerMode: '{provider} 模式',
    };
    const en = {
      panelTitle: 'Cloud Computer',
      brandHome: 'Cloud Computer: back to new chat',
      back: 'Back to conversation',
      workspace: 'Tasks',
      subtitle: 'Tell the Agent what you want to accomplish and check back for progress and results.',
      checking: 'Connecting to your cloud Agent…',
      serviceOk: 'Connected',
      serviceDown: 'Connection error',
      loginTitle: 'Sign in to Cloud Computer',
      loginIntro: 'Sign in with Feishu to view and manage your cloud tasks.',
      loginButton: 'Sign in with Feishu',
      loginWaiting: 'Complete Feishu authorization in your browser. This page will update automatically.',
      loginAgain: 'Reopen Feishu authorization',
      loginTimeout: 'The login wait timed out. Start Feishu authorization again.',
      loginPopupBlocked: 'Your browser blocked the authorization window. Allow pop-ups and try again.',
      openAuthorization: 'Did not open automatically? Click to authorize with Feishu.',
      serviceUnavailable: 'The cloud Agent is unavailable. Try again shortly.',
      feishuUnavailable: 'Feishu sign-in is unavailable. Try again shortly.',
      retry: 'Retry',
      newTask: 'New task',
      taskList: 'Tasks',
      taskCount: '{count} tasks',
      search: 'Search tasks',
      all: 'All',
      queued: 'Queued',
      running: 'Running',
      succeeded: 'Succeeded',
      failed: 'Failed',
      unknown: 'Unknown',
      refresh: 'Refresh task list',
      refreshWorkspace: 'Refresh Cloud Computer',
      refreshWorkspaceHint: 'Reconnect and refresh all tasks (⌘R)',
      refreshing: 'Refreshing…',
      refreshed: 'Refreshed',
      loadMore: 'Load more',
      loadingMore: 'Loading…',
      noTasks: 'No tasks yet',
      noTasksIntro: 'Tell the Agent what you want to accomplish and create your first task.',
      noMatches: 'No matching tasks',
      clearFilters: 'Clear filters',
      untitled: 'Untitled task',
      noPrompt: 'No task description',
      selectTask: 'Select a task',
      selectTaskIntro: 'View the request, Agent progress, and response, or create a new task.',
      detailLoading: 'Loading task details…',
      detailError: 'Could not load task details. Try again.',
      prompt: 'Task request',
      result: 'Agent response',
      taskError: 'This task did not complete',
      taskErrorHint: 'Try again later, or expand Execution Trace below to inspect the cause.',
      repository: 'Repository',
      ref: 'Branch / ref',
      createdAt: 'Created',
      updatedAt: 'Last updated',
      providerSession: 'Session ID',
      provider: 'Provider',
      taskId: 'Task ID',
      technicalDetails: 'Technical details',
      technicalSummary: 'Task, time, usage, and output',
      progress: 'Progress',
      autoUpdate: 'Updates automatically',
      noProgress: 'Waiting for the latest Agent progress…',
      noProgressHint: 'Progress updates automatically. No page refresh is needed.',
      progressQueued: 'Task submitted and waiting for the Agent',
      progressProvisioning: 'Preparing the cloud workspace',
      progressStarted: 'The Agent has started working',
      progressRetry: 'Connection interrupted. Recovering automatically',
      progressReceived: 'The Agent received your request',
      progressRunning: 'The Agent is working on your task',
      progressTool: 'The Agent is using tools to advance the task',
      progressMessage: 'The Agent has produced a response',
      progressStopped: 'Task stopped',
      progressError: 'The task encountered an error',
      progressSucceeded: 'Task completed',
      progressFailed: 'Task did not complete',
      progressIdle: 'The Agent completed this round',
      progressWaiting: 'The Agent is waiting for the next step',
      events: 'Execution Trace',
      eventCount: '{count} events',
      eventPayload: 'Event data',
      noEvents: 'No execution Trace yet.',
      traceTask: 'Task (current turn)',
      traceTime: 'Time',
      traceUsage: 'Usage',
      traceOutput: 'Output (current turn)',
      traceDuration: 'Current-turn duration',
      traceStartedAt: 'Current turn started',
      traceCompletedAt: 'Completed',
      traceInProgress: 'In progress',
      traceToolCalls: 'Tool calls',
      traceAgentMessages: 'Agent outputs',
      traceTokenNotReported: 'Current-turn model events did not report token details; cost is not estimated',
      traceInputTokens: 'Input tokens',
      traceOutputTokens: 'Output tokens',
      traceTotalTokens: 'Total tokens',
      traceCacheReadTokens: 'Cache-read tokens',
      traceNoOutput: 'No output yet',
      traceTaskPending: 'Submitting this turn’s task',
      live: 'Live SSE',
      connecting: 'Connecting event stream',
      reconnecting: 'Reconnecting event stream',
      polling: 'Polling for updates',
      idle: 'Not connected',
      justNow: 'Just now',
      minutesAgo: '{count} min ago',
      hoursAgo: '{count} hr ago',
      daysAgo: '{count} days ago',
      createTitle: 'New task',
      createIntro: 'Describe your goal and let the Agent take it from there.',
      promptLabel: 'What should the Agent do? (required)',
      promptPlaceholder: 'Describe the goal, constraints, and expected result…',
      titleLabel: 'Title (optional)',
      titlePlaceholder: 'Give this task a recognizable name',
      moreOptions: 'More options',
      repoLabel: 'Repository URL (optional)',
      repoPlaceholder: 'https://github.com/acme/repo',
      refLabel: 'Branch / ref (optional)',
      refPlaceholder: 'main',
      characters: '{count} characters',
      cancel: 'Cancel',
      create: 'Create task',
      creating: 'Creating…',
      promptRequired: 'Describe what you want the Agent to accomplish.',
      created: 'Task created. Tracking has started.',
      createFailed: 'Could not create the task. Try again.',
      requestFailed: 'The operation did not complete. Try again.',
      listFailed: 'Could not refresh tasks. Automatic retry remains active.',
      user: 'User',
      chatGreeting: 'What can I help with?',
      chatIntro: 'Just chat naturally. I will keep the context of this conversation.',
      messagePlaceholder: 'Message Cloud Computer',
      send: 'Send',
      sending: 'Sending…',
      newChat: 'New chat',
      history: 'Chat history',
      closeHistory: 'Hide chat history',
      thinking: 'Cloud Computer is thinking…',
      sendFailed: 'Could not send the message. Try again.',
      larkAuthorizationRequired: 'Authorize this user’s Feishu data before creating the task. Open the authorization page in a new window, then return and select “Retry after authorization”; your current message has been kept.',
      openLarkAuthorization: 'Open Feishu authorization',
      retryAfterAuthorization: 'Retry after authorization',
      replyBusy: 'Wait for the current response before sending another message.',
      emptyConversation: 'Choose a conversation or start a new one.',
      providerMode: '{provider} mode',
    };

    const STYLE = `
.ark-page{box-sizing:border-box;height:100%;display:flex;flex-direction:column;overflow:hidden;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px;container-type:inline-size;container-name:ark-cloud}
.ark-page *{box-sizing:border-box}.ark-page button,.ark-page input,.ark-page textarea{font:inherit}.ark-page button{cursor:pointer}.ark-page button:disabled{cursor:not-allowed;opacity:.55}
.ark-header{flex:none;display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:64px;padding:12px 24px;border-bottom:1px solid var(--dsw-alias-border-l3)}
[data-platform='darwin'] .ark-header{padding-top:calc(12px + var(--dsh-frame-top-clearance,0px))}
.ark-header-left,.ark-header-right,.ark-brand,.ark-user,.ark-status-inline{display:flex;align-items:center;gap:10px;min-width:0}.ark-brand{font-weight:600;white-space:nowrap}.ark-brand-mark{display:inline-flex;color:var(--dsw-alias-brand-primary)}
.ark-icon-button,.ark-button{border:1px solid transparent;border-radius:7px;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:30px;padding:4px 10px;color:var(--dsw-alias-label-primary);background:transparent}
.ark-icon-button{width:30px;padding:4px;flex:none}.ark-icon-button:hover,.ark-button-secondary:hover{background:var(--dsw-alias-interactive-bg-hover)}
.ark-button-primary{background:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-inverted);border-color:var(--dsw-alias-button-primary-fill);font-weight:500}.ark-button-primary:hover{background:var(--dsw-alias-button-primary-hover);border-color:var(--dsw-alias-button-primary-hover)}
.ark-button-secondary{background:var(--dsw-alias-bg-layer-1);border-color:var(--dsw-alias-border-l2)}
.ark-service{display:inline-flex;align-items:center;gap:6px;color:var(--dsw-alias-label-secondary);font-size:12px;white-space:nowrap}.ark-dot{width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-label-caption);display:inline-block;flex:none}.ark-dot-live{background:var(--dsw-alias-state-success-primary)}.ark-dot-error{background:var(--dsw-alias-state-error-primary)}.ark-dot-pending{background:var(--dsw-alias-state-warn-primary)}
.ark-provider{color:var(--dsw-alias-state-business-primary);border:1px solid var(--dsw-alias-border-l2);border-radius:5px;padding:1px 6px;font-size:11px;line-height:17px;white-space:nowrap}.ark-user-name{max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary)}
.ark-center{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:32px;overflow:auto}.ark-login{width:100%;max-width:460px;padding:32px;border:1px solid var(--dsw-alias-border-l2);border-radius:14px;background:var(--dsw-alias-bg-layer-1);display:flex;flex-direction:column;align-items:flex-start;gap:14px}.ark-login-icon{color:var(--dsw-alias-brand-primary);margin-bottom:4px}.ark-login h1,.ark-heading h1{margin:0;font-size:22px;line-height:30px;font-weight:550}.ark-login p,.ark-heading p{margin:0;color:var(--dsw-alias-label-secondary)}.ark-login .ark-button{min-height:36px;text-decoration:none}.ark-login-wait{color:var(--dsw-alias-label-secondary);display:flex;align-items:flex-start;gap:8px}.ark-notice{padding:9px 12px;border-radius:7px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);border:1px solid var(--dsw-alias-border-l3);width:100%}.ark-notice-error{color:var(--dsw-alias-state-error-primary);border-color:var(--dsw-alias-state-error-primary)}
.ark-spinner{width:14px;height:14px;border:2px solid var(--dsw-alias-border-l2);border-top-color:var(--dsw-alias-brand-primary);border-radius:50%;display:inline-block;animation:ark-spin .8s linear infinite;flex:none}@keyframes ark-spin{to{transform:rotate(360deg)}}
.ark-workspace{flex:1;min-height:0;display:flex;flex-direction:column;gap:18px;padding:24px;max-width:1440px;width:100%;margin:0 auto}.ark-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex:none}.ark-heading-copy{display:flex;flex-direction:column;gap:4px}.ark-grid{flex:1;min-height:0;display:grid;grid-template-columns:minmax(250px,330px) minmax(0,1fr);gap:16px}.ark-panel{min-width:0;min-height:0;border:1px solid var(--dsw-alias-border-l3);border-radius:11px;background:var(--dsw-alias-bg-layer-1);overflow:hidden}.ark-list-panel{display:flex;flex-direction:column}.ark-list-head{padding:14px;border-bottom:1px solid var(--dsw-alias-border-l3);display:flex;flex-direction:column;gap:11px}.ark-panel-title{display:flex;align-items:center;justify-content:space-between;gap:8px}.ark-panel-title h2,.ark-section-title{margin:0;font-size:14px;line-height:20px;font-weight:550;display:flex;align-items:center;gap:7px}.ark-count{color:var(--dsw-alias-label-caption);font-size:12px;font-weight:400}
.ark-search{display:flex;align-items:center;gap:7px;border:1px solid var(--dsw-alias-border-l2);border-radius:7px;padding:5px 8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-caption)}.ark-search input{width:100%;min-width:0;border:0;outline:0;background:transparent;color:var(--dsw-alias-label-primary);padding:0}.ark-search input::placeholder,.ark-field input::placeholder,.ark-field textarea::placeholder{color:var(--dsw-alias-label-caption)}
.ark-filters{display:flex;gap:5px;flex-wrap:wrap}.ark-filter{border:1px solid transparent;background:transparent;color:var(--dsw-alias-label-secondary);padding:3px 7px;border-radius:6px;font-size:12px}.ark-filter:hover{background:var(--dsw-alias-interactive-bg-hover)}.ark-filter-active{background:var(--dsw-alias-interactive-bg-active);color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2)}
.ark-list{flex:1;min-height:0;overflow-y:auto;padding:7px}.ark-list-item{display:block;width:100%;text-align:left;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary);padding:11px;margin:0 0 4px}.ark-list-item:hover{background:var(--dsw-alias-interactive-bg-hover)}.ark-list-item-selected{background:var(--dsw-alias-interactive-bg-active);border-color:var(--dsw-alias-brand-primary)}.ark-task-top{display:flex;align-items:flex-start;gap:8px}.ark-task-heading{min-width:0;flex:1}.ark-task-title{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ark-task-prompt{margin-top:3px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:17px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}.ark-task-meta{display:flex;align-items:center;gap:7px;margin-top:8px;color:var(--dsw-alias-label-caption);font-size:11px}.ark-task-repo{min-width:0;max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ark-task-time{margin-left:auto;white-space:nowrap}.ark-status-badge{display:inline-flex;align-items:center;gap:4px;flex:none;border-radius:5px;padding:1px 6px;font-size:11px;line-height:17px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary)}.ark-status-running{color:var(--dsw-alias-state-business-primary)}.ark-status-succeeded{color:var(--dsw-alias-state-success-primary)}.ark-status-failed{color:var(--dsw-alias-state-error-primary)}.ark-status-queued{color:var(--dsw-alias-state-warn-label)}
.ark-list-foot{flex:none;padding:10px 14px;border-top:1px solid var(--dsw-alias-border-l3);display:flex;justify-content:center}.ark-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:32px 18px;color:var(--dsw-alias-label-secondary);gap:9px}.ark-empty-icon{color:var(--dsw-alias-label-caption);margin-bottom:4px}.ark-empty h2,.ark-empty h3{margin:0;color:var(--dsw-alias-label-primary);font-size:16px;font-weight:500}.ark-empty p{margin:0;max-width:420px}.ark-empty .ark-button{margin-top:6px}
.ark-detail{overflow-y:auto;position:relative}.ark-detail-inner{padding:22px;display:flex;flex-direction:column;gap:20px;min-height:100%}.ark-detail-head{display:flex;flex-direction:column;gap:12px;border-bottom:1px solid var(--dsw-alias-border-l3);padding-bottom:18px}.ark-detail-title-row{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.ark-detail-title{margin:0;font-size:20px;line-height:28px;font-weight:550;overflow-wrap:anywhere}.ark-detail-id{color:var(--dsw-alias-label-caption);font-family:var(--dsh-font-family-mono,monospace);font-size:11px;overflow-wrap:anywhere}.ark-detail-meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 20px}.ark-meta-item{min-width:0}.ark-meta-label{display:block;color:var(--dsw-alias-label-caption);font-size:11px;margin-bottom:2px}.ark-meta-value{display:block;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}.ark-meta-value a{color:var(--dsw-alias-state-business-primary);text-decoration:none;display:inline-flex;align-items:center;gap:4px}.ark-section{display:flex;flex-direction:column;gap:9px}.ark-pre{margin:0;padding:13px;border:1px solid var(--dsw-alias-border-l3);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-family:var(--dsh-font-family-mono,monospace);font-size:12px;line-height:19px;white-space:pre-wrap;overflow-wrap:anywhere}.ark-result{background:var(--dsw-alias-bg-layer-2)}.ark-error-text{color:var(--dsw-alias-state-error-primary)}
.ark-events-head{display:flex;align-items:center;justify-content:space-between;gap:8px}.ark-event-list{display:flex;flex-direction:column}.ark-event{position:relative;padding:0 0 17px 24px;border-left:1px solid var(--dsw-alias-border-l2);margin-left:6px}.ark-event:last-child{padding-bottom:0}.ark-event-marker{position:absolute;left:-7px;top:4px;width:13px;height:13px;border-radius:50%;background:var(--dsw-alias-brand-primary);border:3px solid var(--dsw-alias-bg-layer-1);box-sizing:content-box}.ark-event-success .ark-event-marker{background:var(--dsw-alias-state-success-primary)}.ark-event-error .ark-event-marker{background:var(--dsw-alias-state-error-primary)}.ark-event-pending .ark-event-marker{background:var(--dsw-alias-state-warn-primary)}.ark-event-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.ark-event-message{overflow-wrap:anywhere}.ark-event-time{flex:none;color:var(--dsw-alias-label-caption);font-size:11px}.ark-event-type{color:var(--dsw-alias-label-caption);font-size:11px;font-family:var(--dsh-font-family-mono,monospace);margin-top:2px}.ark-event details{margin-top:6px}.ark-event summary{cursor:pointer;color:var(--dsw-alias-label-secondary);font-size:11px}.ark-event details .ark-pre{margin-top:6px;max-height:360px;overflow:auto}
.ark-progress-list{display:flex;flex-direction:column;gap:8px}.ark-progress-item{display:flex;align-items:flex-start;gap:10px;padding:8px 0}.ark-progress-dot{width:7px;height:7px;margin-top:7px;border-radius:50%;background:var(--dsw-alias-label-caption);flex:none}.ark-progress-success .ark-progress-dot{background:var(--dsw-alias-state-success-primary)}.ark-progress-error .ark-progress-dot{background:var(--dsw-alias-state-error-primary)}.ark-progress-message{flex:1;min-width:0;overflow-wrap:anywhere}.ark-progress-time{flex:none;color:var(--dsw-alias-label-caption);font-size:11px}.ark-technical,.ark-options{border-top:1px solid var(--dsw-alias-border-l3);padding-top:8px}.ark-technical>summary,.ark-options>summary{display:flex;align-items:center;gap:8px;min-height:36px;cursor:pointer;color:var(--dsw-alias-label-secondary);list-style:none}.ark-technical>summary::-webkit-details-marker,.ark-options>summary::-webkit-details-marker{display:none}.ark-technical>summary small,.ark-options>summary small{margin-left:auto;color:var(--dsw-alias-label-caption);font-size:11px}.ark-technical-body{display:flex;flex-direction:column;gap:16px;padding:12px 0 4px}.ark-technical-meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 20px}.ark-options-body{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding-top:12px}.ark-error-details{margin-top:8px}.ark-error-details summary{cursor:pointer}.ark-error-details .ark-pre{margin-top:6px;max-height:240px;overflow:auto}
.ark-chat-shell{position:relative;flex:1;min-height:0;display:flex;overflow:hidden;background:var(--dsw-alias-bg-base)}.ark-history{width:260px;flex:none;display:flex;flex-direction:column;border-right:1px solid var(--dsw-alias-border-l3);background:var(--dsw-alias-bg-layer-1);overflow:hidden}.ark-history-head{padding:16px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--dsw-alias-border-l3)}.ark-history-head h2{margin:0;font-size:14px;font-weight:500}.ark-history-list{flex:1;overflow-y:auto;padding:8px}.ark-history-item{width:100%;padding:10px 12px;margin-bottom:4px;text-align:left;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary)}.ark-history-item:hover{background:var(--dsw-alias-interactive-bg-hover)}.ark-history-item-selected{background:var(--dsw-alias-interactive-bg-active);border-color:var(--dsw-alias-border-l2)}.ark-history-title{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:400}.ark-history-time{display:block;margin-top:4px;color:var(--dsw-alias-label-caption);font-size:11px}.ark-chat-column{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column}.ark-chat-scroll{flex:1;min-height:0;overflow-y:auto}.ark-chat-content{width:100%;max-width:840px;margin:0 auto;padding:32px 28px 20px}.ark-chat-welcome{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:48px 24px}.ark-chat-welcome h1{margin:16px 0 8px;font-size:26px;line-height:36px;font-weight:500}.ark-chat-welcome p{margin:0;color:var(--dsw-alias-label-secondary)}.ark-message{display:flex;margin:0 0 24px}.ark-message-user{justify-content:flex-end}.ark-message-agent{justify-content:flex-start}.ark-message-bubble{max-width:82%;padding:10px 14px;border-radius:12px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:22px}.ark-message-user .ark-message-bubble{background:var(--dsw-alias-interactive-bg-active);border:1px solid var(--dsw-alias-border-l2);border-bottom-right-radius:4px}.ark-message-agent .ark-message-bubble{max-width:100%;padding:0;background:transparent}.ark-chat-thinking{display:flex;align-items:center;gap:8px;color:var(--dsw-alias-label-secondary);margin:8px 0 20px}.ark-composer-area{flex:none;padding:12px 24px 18px;background:var(--dsw-alias-bg-base)}.ark-composer{width:100%;max-width:840px;margin:0 auto;display:flex;align-items:flex-end;gap:8px;padding:8px;border:1px solid var(--dsw-alias-border-l2);border-radius:14px;background:var(--dsw-alias-bg-layer-1)}.ark-composer:focus-within{border-color:var(--dsw-alias-brand-primary)}.ark-composer textarea{flex:1;min-width:0;min-height:28px;max-height:160px;padding:4px 6px;resize:none;border:0;outline:0;background:transparent;color:var(--dsw-alias-label-primary);line-height:20px}.ark-composer textarea::placeholder{color:var(--dsw-alias-label-caption)}.ark-send{width:34px;height:34px;flex:none;padding:0;border-radius:9px}.ark-chat-technical{width:100%;max-width:840px;margin:8px auto 0}.ark-chat-technical .ark-technical{margin-top:0}.ark-chat-error{max-width:840px;margin:0 auto 12px}.ark-chat-header-actions{display:flex;align-items:center;gap:6px}.ark-chat-header-actions .ark-button{min-height:30px}.ark-new-chat-icon{display:inline-flex}
.ark-dialog{width:min(620px,calc(100vw - 36px));padding:0;border:1px solid var(--dsw-alias-border-l2);border-radius:13px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 20px 70px var(--dsw-alias-border-l2)}.ark-dialog::backdrop{background:color-mix(in srgb,var(--dsw-alias-label-primary) 32%,transparent)}.ark-dialog-form{padding:22px;display:flex;flex-direction:column;gap:16px}.ark-dialog-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.ark-dialog-head h2{margin:0;font-size:18px;line-height:26px}.ark-dialog-head p{margin:4px 0 0;color:var(--dsw-alias-label-secondary)}.ark-field{display:flex;flex-direction:column;gap:6px}.ark-field-label-row{display:flex;align-items:center;justify-content:space-between;gap:10px}.ark-field label{font-weight:500}.ark-field input,.ark-field textarea{width:100%;border:1px solid var(--dsw-alias-border-l2);border-radius:7px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);padding:8px 10px;outline:0}.ark-field input:focus,.ark-field textarea:focus,.ark-search:focus-within{border-color:var(--dsw-alias-brand-primary)}.ark-field textarea{min-height:150px;resize:vertical;line-height:20px}.ark-field-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.ark-char-count{color:var(--dsw-alias-label-caption);font-size:11px;font-weight:400}.ark-dialog-actions{display:flex;justify-content:flex-end;gap:8px;padding-top:4px}.ark-toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:20;padding:9px 14px;border-radius:8px;background:var(--dsw-alias-bg-layer-3);border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary);box-shadow:0 8px 30px var(--dsw-alias-border-l2)}.ark-mobile-back{display:none}
.ark-list::-webkit-scrollbar,.ark-detail::-webkit-scrollbar{width:8px}.ark-list::-webkit-scrollbar-thumb,.ark-detail::-webkit-scrollbar-thumb{background:var(--dsw-alias-scrollbar-bg-l2);border-radius:8px}.ark-list::-webkit-scrollbar-thumb:hover,.ark-detail::-webkit-scrollbar-thumb:hover{background:var(--dsw-alias-scrollbar-hover-l2)}
@media(max-width:800px){.ark-header{padding-inline:16px}.ark-header-right .ark-user{display:none}.ark-chat-header-actions span{display:none}.ark-history{width:220px;position:absolute;z-index:5;inset:0 auto 0 0;box-shadow:8px 0 24px var(--dsw-alias-border-l2)}.ark-chat-content{padding:24px 18px 16px}.ark-composer-area{padding:10px 14px 14px}.ark-header-left,.ark-header-right{gap:6px}.ark-header-left>.ark-button{font-size:0;width:32px;padding:4px}.ark-header-left>.ark-button svg{width:16px;height:16px}}
@media(max-width:520px){.ark-brand span{display:none}.ark-service span:not(.ark-dot){display:none}.ark-header-right [data-ark-refresh='workspace'] span{display:none}.ark-history{position:absolute;z-index:5;inset:0 auto 0 0;width:min(280px,85vw);box-shadow:8px 0 24px var(--dsw-alias-border-l2)}.ark-center{padding:16px}.ark-login{padding:24px}.ark-technical>summary small{display:none}.ark-chat-welcome h1{font-size:22px}.ark-message-bubble{max-width:92%}}
@media(prefers-reduced-motion:reduce){.ark-spinner{animation:none}}
.ark-brand-button{border:1px solid transparent;background:transparent;color:inherit;font:inherit;cursor:pointer;padding:4px 6px;margin-left:-6px;min-height:32px;border-radius:7px;transition:background-color .15s ease}
.ark-brand-button:hover{background:var(--dsw-alias-interactive-bg-hover)}
.ark-brand-button:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.ark-error-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px}.ark-error-actions .ark-button{text-decoration:none}
.ark-account{display:inline-flex;align-items:center;gap:8px;min-width:0;white-space:nowrap;cursor:default}
.ark-account-avatar{width:24px;height:24px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;flex:none;background:var(--dsw-alias-interactive-bg-active);color:var(--dsw-alias-label-primary);font-size:12px;font-weight:600}
.ark-account-name{max-width:120px;color:var(--dsw-alias-label-primary);font-weight:500}
.ark-account-divider{width:1px;height:14px;flex:none;background:var(--dsw-alias-border-l2)}
.ark-account .ark-service{font-size:11px}
@media(max-width:800px){.ark-account-name,.ark-account-avatar,.ark-account-divider{display:none}}
    @media(max-width:520px){.ark-brand-button{display:none}}
    .ark-trace-overview{display:flex;flex-direction:column;gap:14px;padding:14px;border:1px solid var(--dsw-alias-border-l3);border-radius:10px;background:var(--dsw-alias-bg-layer-1)}
    .ark-trace-block{min-width:0}.ark-trace-heading{margin:0 0 8px;font-size:12px;line-height:18px;font-weight:600;color:var(--dsw-alias-label-secondary)}
    .ark-trace-task{margin:0;padding:10px 12px;border-radius:8px;background:var(--dsw-alias-bg-base);white-space:pre-wrap;overflow-wrap:anywhere;color:var(--dsw-alias-label-primary)}
    .ark-trace-time-grid,.ark-trace-usage-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
    .ark-trace-usage-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
    .ark-trace-metric{min-width:0;padding:9px 11px;border:1px solid var(--dsw-alias-border-l3);border-radius:8px;background:var(--dsw-alias-bg-base)}
    .ark-trace-metric span{display:block;color:var(--dsw-alias-label-caption);font-size:11px}.ark-trace-metric strong{display:block;margin-top:3px;color:var(--dsw-alias-label-primary);font-size:12px;font-weight:500;overflow-wrap:anywhere}
    .ark-trace-tokens{margin:8px 0 0;color:var(--dsw-alias-label-secondary);font-size:12px;overflow-wrap:anywhere}
    .ark-trace-output{margin:0;max-height:360px;overflow:auto}
    .ark-trace-chevron{flex:none;transition:transform .15s ease}.ark-technical[open]>summary .ark-trace-chevron{transform:rotate(180deg)}
    @container ark-cloud (max-width:700px){.ark-trace-time-grid,.ark-trace-usage-grid{grid-template-columns:1fr}}
    `;

    class ApiError extends Error {
      constructor(message, status, data) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.data = data;
      }
    }

    async function api(path, options = {}) {
      const headers = new Headers(options.headers || {});
      if (!headers.has('Accept')) headers.set('Accept', 'application/json');
      let response;
      try {
        response = await fetch(path, { ...options, headers, credentials: 'same-origin' });
      } catch (error) {
        if (error?.name === 'AbortError') throw error;
        throw new ApiError('Network request failed', 0, null);
      }
      const text = await response.text();
      let data = {};
      if (text) {
        try { data = JSON.parse(text); } catch { data = { message: text }; }
      }
      if (!response.ok) {
        const message = data?.error?.message || data?.message || `HTTP ${response.status}`;
        throw new ApiError(message, response.status, data);
      }
      return data;
    }

    function postOptions(body) {
      return {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'cloud-agent' },
        body: JSON.stringify(body),
      };
    }

    const HISTORY_BREAKPOINT = 800;
    const WORKSPACE_UI_PREFIX = 'arkCloudAgent.workspace.v1';

    function historyIsNarrow() {
      return Number(window.innerWidth) <= HISTORY_BREAKPOINT;
    }

    function normalizeSelectedId(value) {
      if (typeof value === 'number' && Number.isFinite(value)) value = String(value);
      if (typeof value !== 'string') return null;
      const id = value.trim();
      if (!id || id.length > 256 || /[\u0000-\u001f\u007f]/.test(id)) return null;
      return id;
    }

    function workspaceUserId(user) {
      const value = user?.id ?? user?.user_id;
      if (value === undefined || value === null || value === '') return null;
      return String(value);
    }

    function workspaceUiKey(userId) {
      return `${WORKSPACE_UI_PREFIX}:${encodeURIComponent(String(userId))}`;
    }

    function readWorkspaceUiState(userId, storage) {
      const empty = { selectedId: null, historyOpen: null };
      if (userId === undefined || userId === null || userId === '') return empty;
      try {
        const target = storage || window.localStorage;
        const raw = target.getItem(workspaceUiKey(userId));
        if (!raw) return empty;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return empty;
        return {
          selectedId: normalizeSelectedId(parsed.selectedId),
          historyOpen: typeof parsed.historyOpen === 'boolean' ? parsed.historyOpen : null,
        };
      } catch {
        return empty;
      }
    }

    function writeWorkspaceUiState(userId, patch, storage) {
      if (userId === undefined || userId === null || userId === '') return null;
      try {
        const current = readWorkspaceUiState(userId, storage);
        const next = {
          selectedId: Object.hasOwn(patch, 'selectedId')
            ? normalizeSelectedId(patch.selectedId)
            : current.selectedId,
          historyOpen: Object.hasOwn(patch, 'historyOpen') && typeof patch.historyOpen === 'boolean'
            ? patch.historyOpen
            : current.historyOpen,
        };
        const target = storage || window.localStorage;
        target.setItem(workspaceUiKey(userId), JSON.stringify(next));
        return next;
      } catch {
        return null;
      }
    }

    function resolveHistoryOpen(savedPreference, narrow) {
      const preference = typeof savedPreference === 'boolean' ? savedPreference : true;
      return { preference, open: narrow ? false : preference };
    }

    function historyOpenAfterNavigation(narrow, open) {
      return narrow ? false : open;
    }

    function supportsServerSse(status) {
      return status?.supportsSse === true;
    }

    function isMissingTaskError(error) {
      return error?.status === 404
        || (error?.status === 400 && error?.data?.error?.code === 'invalid_task_id');
    }

    const ICONS = {
      plus: ['M12 5v14M5 12h14'],
      arrowLeft: ['m15 18-6-6 6-6M9 12h11'],
      arrowRight: ['m9 18 6-6-6-6'],
      refresh: ['M20 6v5h-5M4 18v-5h5', 'M18.5 9A7 7 0 0 0 6 6.5L4 11m16 2-2 4.5A7 7 0 0 1 5.5 15'],
      close: ['m6 6 12 12M18 6 6 18'],
      search: ['m20 20-4-4', 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z'],
      inbox: ['M4 5h16l1 10v4H3v-4L4 5Z', 'M3 15h5l2 2h4l2-2h5'],
      clock: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 7v5l3 2'],
      activity: ['M3 12h4l2-6 4 12 2-6h6'],
      check: ['m5 12 4 4L19 6'],
      chevronDown: ['m6 9 6 6 6-6'],
      alert: ['M12 9v4m0 4v.01', 'M10.3 4.2 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z'],
      external: ['M14 5h5v5m0-5-8 8', 'M18 13v6H5V6h6'],
      cloud: ['M7 18h11a4 4 0 0 0 .5-8A6 6 0 0 0 7 8a5 5 0 0 0 0 10Z'],
    };

    function Icon({ name, size = 16, className = '' }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round',
        className, 'aria-hidden': 'true',
      }, ...(ICONS[name] || ICONS.cloud).map((d, index) => h('path', { d, key: index })));
    }

    function CloudMark({ size = 20 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 32 32', fill: 'none', 'aria-hidden': 'true' },
        h('path', { d: 'M8 23h15a6 6 0 0 0 .8-11.95A9 9 0 0 0 6.8 8.2 7.4 7.4 0 0 0 8 23Z', fill: 'currentColor', opacity: '.16' }),
        h('path', { d: 'M8 23h15a6 6 0 0 0 .8-11.95A9 9 0 0 0 6.8 8.2 7.4 7.4 0 0 0 8 23Z', stroke: 'currentColor', strokeWidth: 1.6, strokeLinejoin: 'round' }),
        h('path', { d: 'm17 10-3 7h4l-3 6 7-9h-4l2-4h-3Z', fill: 'currentColor' }));
    }

    function StatusBadge({ status, t }) {
      const known = ['queued', 'running', 'succeeded', 'failed'].includes(status);
      const value = known ? status : 'unknown';
      return h('span', { className: `ark-status-badge ark-status-${value}` },
        h(Icon, { name: status === 'succeeded' ? 'check' : status === 'failed' ? 'alert' : status === 'running' ? 'activity' : 'clock', size: 12 }),
        known ? t(status) : (status || t('unknown')));
    }

    function dateValue(value) {
      if (value === null || value === undefined || value === '') return null;
      const date = new Date(value);
      return Number.isFinite(date.getTime()) ? date : null;
    }

    function fullTime(value) {
      const date = dateValue(value);
      return date ? new Intl.DateTimeFormat(undefined, {
        year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
      }).format(date) : '—';
    }

    function shortTime(value) {
      const date = dateValue(value);
      return date ? new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(date) : '—';
    }

    function relativeTime(value, t) {
      const date = dateValue(value);
      if (!date) return '—';
      const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
      if (seconds < 45) return t('justNow');
      if (seconds < 3600) return t('minutesAgo', { count: String(Math.max(1, Math.floor(seconds / 60))) });
      if (seconds < 86400) return t('hoursAgo', { count: String(Math.floor(seconds / 3600)) });
      if (seconds < 7 * 86400) return t('daysAgo', { count: String(Math.floor(seconds / 86400)) });
      return new Intl.DateTimeFormat(undefined, { month: '2-digit', day: '2-digit' }).format(date);
    }

    function taskTitle(task, t) {
      const title = typeof task?.title === 'string' ? task.title.trim() : '';
      if (title) return title;
      const prompt = typeof task?.prompt === 'string' ? task.prompt.trim() : '';
      return prompt ? prompt.replace(/\s+/g, ' ').slice(0, 80) : t('untitled');
    }

    function shortRepo(value) {
      return String(value || '').replace(/^https?:\/\//, '').replace(/\.git\/?$/, '').replace(/\/$/, '');
    }

    function safeHttpUrl(value) {
      try {
        const url = new URL(String(value));
        return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null;
      } catch { return null; }
    }

    function isLarkAuthorizationError(error) {
      return error?.status === 428 && error?.data?.error?.code === 'lark_authorization_required';
    }

    function larkAuthorizationUrl(error) {
      if (!isLarkAuthorizationError(error)) return null;
      let details = error.data.error.details;
      if (typeof details === 'string') {
        try { details = JSON.parse(details); } catch { return null; }
      }
      if (!details || typeof details !== 'object' || Array.isArray(details)) return null;
      return safeHttpUrl(details.authorization_url);
    }

    function eventTone(event, task) {
      const type = String(event.type || '').toLowerCase();
      if (/fail|error|exception/.test(type)) return 'error';
      if (/succeed|success|complete|done|finish/.test(type)) return 'success';
      if (/queue|wait|pending/.test(type)) return 'pending';
      if (task?.status === 'failed' && /status/.test(type)) return 'error';
      if (task?.status === 'succeeded' && /status/.test(type)) return 'success';
      return 'default';
    }

    function payloadText(payload) {
      if (payload === undefined || payload === null || payload === '') return '';
      if (payload instanceof Error || (typeof payload === 'object' && typeof payload.message === 'string' && (payload.name === 'Error' || typeof payload.stack === 'string'))) {
        return payload.stack || payload.message;
      }
      if (typeof payload === 'string') return payload;
      try { return JSON.stringify(payload, null, 2); } catch { return String(payload); }
    }

    function traceDuration(startedAt, completedAt) {
      const start = dateValue(startedAt)?.getTime();
      const end = dateValue(completedAt)?.getTime();
      if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) return null;
      return `${((end - start) / 1000).toFixed(1)}s`;
    }

    function readTraceUsage(value) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
      const aliases = {
        inputTokens: ['inputTokens', 'input_tokens', 'promptTokens', 'prompt_tokens'],
        outputTokens: ['outputTokens', 'output_tokens', 'completionTokens', 'completion_tokens'],
        totalTokens: ['totalTokens', 'total_tokens'],
        cacheReadTokens: ['cacheReadTokens', 'cache_read_input_tokens', 'cache_read_tokens'],
      };
      const result = {};
      for (const [target, keys] of Object.entries(aliases)) {
        const key = keys.find((candidate) => Number.isSafeInteger(value[candidate]) && value[candidate] >= 0);
        if (key) result[target] = value[key];
      }
      return Object.keys(result).length ? result : null;
    }

    function traceTokenUsage(events) {
      const total = {};
      let found = false;
      for (const event of events) {
        const payload = event?.payload;
        // Ark span.model_request_end.model_usage is per request. session.usage is
        // cumulative for the whole Session and must not be summed into a turn.
        const usage = readTraceUsage(payload?.model_usage);
        if (!usage) continue;
        found = true;
        for (const [key, value] of Object.entries(usage)) total[key] = (total[key] || 0) + value;
      }
      return found ? total : null;
    }

    function traceMetric(label, value) {
      return h('div', { className: 'ark-trace-metric' }, h('span', null, label), h('strong', null, value));
    }

    function currentTurnEvents(task, events) {
      if (!task.turn_started_at) return events;
      const anchorIndex = task.turn_anchor_event_id
        ? events.findIndex((event) => event.provider_event_id === task.turn_anchor_event_id)
        : -1;
      if (anchorIndex >= 0) return events.slice(anchorIndex + 1);
      const startedAt = dateValue(task.turn_started_at)?.getTime();
      if (!Number.isFinite(startedAt)) return [];
      return events.filter((event) => {
        const createdAt = dateValue(event.created_at)?.getTime();
        return Number.isFinite(createdAt) && createdAt >= startedAt;
      });
    }

    function TraceOverview({ task, events, t }) {
      const turnEvents = currentTurnEvents(task, events);
      const usage = traceTokenUsage(turnEvents);
      const toolCalls = turnEvents.filter((event) => event.type === 'agent.tool_use').length;
      const agentEvents = turnEvents.filter((event) => event.type === 'agent.message');
      const userEvents = turnEvents.filter((event) => event.type === 'user.message');
      const currentPrompt = eventText(userEvents[userEvents.length - 1]);
      const prompt = currentPrompt || (task.turn_started_at ? t('traceTaskPending') : task.prompt);
      const output = task.result_summary || eventText(agentEvents[agentEvents.length - 1]) || '';
      const duration = traceDuration(task.turn_started_at || task.started_at || task.created_at, task.completed_at);
      const pending = ['queued', 'running'].includes(task.status);
      const completionText = task.completed_at ? fullTime(task.completed_at) : (pending ? t('traceInProgress') : '—');
      const tokenText = usage
        ? [
            ['traceInputTokens', usage.inputTokens],
            ['traceOutputTokens', usage.outputTokens],
            ['traceTotalTokens', usage.totalTokens],
            ['traceCacheReadTokens', usage.cacheReadTokens],
          ].filter(([, value]) => Number.isSafeInteger(value)).map(([key, value]) => `${t(key)} ${value.toLocaleString()}`).join(' · ')
        : t('traceTokenNotReported');
      return h('div', { className: 'ark-trace-overview', 'aria-label': t('events') },
        h('section', { className: 'ark-trace-block', 'aria-label': t('traceTask') },
          h('h3', { className: 'ark-trace-heading' }, t('traceTask')),
          h('p', { className: 'ark-trace-task' }, prompt || t('noPrompt'))),
        h('section', { className: 'ark-trace-block', 'aria-label': t('traceTime') },
          h('h3', { className: 'ark-trace-heading' }, t('traceTime')),
          h('div', { className: 'ark-trace-time-grid' },
            traceMetric(t('createdAt'), fullTime(task.created_at)),
            traceMetric(t('traceStartedAt'), fullTime(task.turn_started_at || task.started_at)),
            traceMetric(t('traceCompletedAt'), completionText),
            traceMetric(t('traceDuration'), duration || (pending ? t('traceInProgress') : '—')))),
        h('section', { className: 'ark-trace-block', 'aria-label': t('traceUsage') },
          h('h3', { className: 'ark-trace-heading' }, t('traceUsage')),
          h('div', { className: 'ark-trace-usage-grid' },
            traceMetric(t('events'), String(turnEvents.length)),
            traceMetric(t('traceToolCalls'), String(toolCalls)),
            traceMetric(t('traceAgentMessages'), String(agentEvents.length))),
          h('p', { className: 'ark-trace-tokens' }, tokenText)),
        h('section', { className: 'ark-trace-block', 'aria-label': t('traceOutput') },
          h('h3', { className: 'ark-trace-heading' }, t('traceOutput')),
          h('pre', { className: 'ark-pre ark-trace-output' }, output || t('traceNoOutput'))));
    }

    function progressMessage(event, task, t) {
      const type = String(event.type || '').toLowerCase();
      const messages = {
        'task.queued': 'progressQueued',
        'task.provisioning': 'progressProvisioning',
        'task.started': 'progressStarted',
        'task.poll_retry': 'progressRetry',
        'user.message': 'progressReceived',
        'session.status_running': 'progressRunning',
        'agent.tool_use': 'progressTool',
        'agent.message': 'progressMessage',
        'session.status_terminated': 'progressStopped',
        'session.status_failed': 'progressError',
        'session.status_error': 'progressError',
        'task.succeeded': 'progressSucceeded',
        'task.failed': 'progressFailed',
      };
      if (type === 'session.status_idle') {
        const stopReason = event.payload?.stop_reason?.type;
        return t(stopReason && stopReason !== 'end_turn' ? 'progressWaiting' : 'progressIdle');
      }
      if (type === 'task.failed' && task?.status === 'succeeded') return null;
      return messages[type] ? t(messages[type]) : null;
    }

    function ErrorNotice({ message, diagnostic, t, authorizationUrl = null, onRetry = null, retrying = false }) {
      const safeAuthorizationUrl = safeHttpUrl(authorizationUrl);
      return h('div', { className: 'ark-notice ark-notice-error', role: 'alert' },
        h('span', null, message),
        (safeAuthorizationUrl || onRetry) && h('div', { className: 'ark-error-actions' },
          safeAuthorizationUrl && h('a', {
            className: 'ark-button ark-button-primary', href: safeAuthorizationUrl,
            target: '_blank', rel: 'noopener noreferrer',
          }, t('openLarkAuthorization'), h(Icon, { name: 'external', size: 12 })),
          onRetry && h('button', {
            type: 'button', className: 'ark-button ark-button-secondary', disabled: retrying, onClick: onRetry,
          }, retrying ? h('span', { className: 'ark-spinner' }) : h(Icon, { name: 'refresh', size: 12 }), t('retryAfterAuthorization'))),
        diagnostic && diagnostic !== message && h('details', { className: 'ark-error-details' },
          h('summary', null, t('technicalDetails')),
          h('pre', { className: 'ark-pre' }, diagnostic)));
    }

    function diagnosticText(error) {
      if (!error) return '';
      if (typeof error === 'string') return error;
      const lines = [];
      if (error.message) lines.push(String(error.message));
      if (error.status) lines.push(`HTTP ${error.status}`);
      if (error.data) {
        try { lines.push(JSON.stringify(error.data, null, 2)); } catch { /* Ignore non-serializable diagnostics. */ }
      }
      return lines.join('\n');
    }

    function makeIdempotencyKey() {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
      return `dsh-${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
    }

    function EventTimeline({ events, task, streamStatus, t }) {
      const streamLabels = { live: 'live', connecting: 'connecting', reconnecting: 'reconnecting', polling: 'polling', idle: 'idle' };
      return h('section', { className: 'ark-section', 'aria-label': t('events') },
        h('div', { className: 'ark-events-head' },
          h('h3', { className: 'ark-section-title' }, h(Icon, { name: 'activity' }), t('events'), h('span', { className: 'ark-count' }, t('eventCount', { count: String(events.length) }))),
          h('span', { className: 'ark-service' },
            h('span', { className: `ark-dot ${streamStatus === 'live' ? 'ark-dot-live' : streamStatus === 'reconnecting' ? 'ark-dot-error' : streamStatus === 'connecting' ? 'ark-dot-pending' : ''}` }),
            t(streamLabels[streamStatus] || 'idle'))),
        events.length === 0
          ? h('div', { className: 'ark-empty' }, h('p', null, t('noEvents')))
          : h('div', { className: 'ark-event-list' }, events.map((event, index) => {
            const tone = eventTone(event, task);
            const payload = payloadText(event.payload);
            return h('article', { className: `ark-event ark-event-${tone}`, key: event.id ?? `${event.created_at}-${index}` },
              h('span', { className: 'ark-event-marker', 'aria-hidden': 'true' }),
              h('div', { className: 'ark-event-top' },
                h('div', { className: 'ark-event-message' }, event.message || event.type || 'event'),
                h('time', { className: 'ark-event-time', title: fullTime(event.created_at) }, shortTime(event.created_at))),
              h('div', { className: 'ark-event-type' }, event.type || 'event'),
              payload && payload !== event.message && h('details', null,
                h('summary', null, t('eventPayload')), h('pre', { className: 'ark-pre' }, payload)));
          })));
    }

    function TechnicalDetails({ task, events, streamStatus, t }) {
      const repo = task.repo_url ? safeHttpUrl(task.repo_url) : null;
      return h('details', { className: 'ark-technical' },
        h('summary', null, h('span', null, t('events')), h('small', null, t('technicalSummary')), h(Icon, { name: 'chevronDown', className: 'ark-trace-chevron' })),
        h('div', { className: 'ark-technical-body' },
          h(TraceOverview, { task, events, t }),
          h('div', { className: 'ark-technical-meta' },
            h('div', { className: 'ark-meta-item' }, h('span', { className: 'ark-meta-label' }, t('taskId')), h('span', { className: 'ark-meta-value ark-detail-id' }, task.id)),
            task.provider && h('div', { className: 'ark-meta-item' }, h('span', { className: 'ark-meta-label' }, t('provider')), h('span', { className: 'ark-meta-value' }, task.provider)),
            task.provider_session_id && h('div', { className: 'ark-meta-item' }, h('span', { className: 'ark-meta-label' }, t('providerSession')), h('span', { className: 'ark-meta-value' }, task.provider_session_id)),
            task.repo_url && h('div', { className: 'ark-meta-item' }, h('span', { className: 'ark-meta-label' }, t('repository')),
              repo ? h('a', { className: 'ark-meta-value', href: repo, target: '_blank', rel: 'noopener noreferrer', title: task.repo_url }, shortRepo(task.repo_url), h(Icon, { name: 'external', size: 12 })) : h('span', { className: 'ark-meta-value' }, task.repo_url)),
            task.ref && h('div', { className: 'ark-meta-item' }, h('span', { className: 'ark-meta-label' }, t('ref')), h('span', { className: 'ark-meta-value' }, task.ref))),
          task.error && h('section', { className: 'ark-section' }, h('h3', { className: 'ark-section-title ark-error-text' }, t('taskError')), h('pre', { className: 'ark-pre ark-error-text' }, payloadText(task.error))),
          h(EventTimeline, { events, task, streamStatus, t })));
    }

    function eventText(event) {
      if (typeof event?.message === 'string' && event.type !== 'user.message') return event.message;
      const content = event?.payload?.content;
      if (Array.isArray(content)) {
        return content.filter((block) => block?.type === 'text' && typeof block.text === 'string')
          .map((block) => block.text).join('\n').trim();
      }
      return typeof event?.message === 'string' ? event.message : '';
    }

    function chatMessages(task, events) {
      if (!task) return [];
      const messages = [{ id: `initial-${task.id}`, role: 'user', text: task.prompt || '' }];
      let userEvents = 0;
      let agentMessages = 0;
      for (const event of events) {
        if (event.type === 'user.message') {
          userEvents += 1;
          if (userEvents === 1) continue;
          const text = eventText(event);
          if (text) messages.push({ id: event.id ?? `user-${userEvents}`, role: 'user', text });
        } else if (event.type === 'agent.message') {
          const text = eventText(event);
          if (text) {
            agentMessages += 1;
            messages.push({ id: event.id ?? `agent-${agentMessages}`, role: 'agent', text });
          }
        }
      }
      if (agentMessages === 0 && task.result_summary) {
        messages.push({ id: `result-${task.id}`, role: 'agent', text: String(task.result_summary) });
      }
      return messages.filter((message) => message.text);
    }

    function ChatConversation({ task, events, streamStatus, loading, error, t }) {
      const endRef = useRef(null);
      const messages = chatMessages(task, events);
      useEffect(() => {
        endRef.current?.scrollIntoView?.({ block: 'end' });
      }, [messages.length, task?.status, task?.id]);
      if (!task) {
        return h('div', { className: 'ark-chat-welcome' },
          h(CloudMark, { size: 48 }),
          h('h1', null, t('chatGreeting')),
          h('p', null, t('chatIntro')));
      }
      return h('div', { className: 'ark-chat-content' },
        loading && h('div', { className: 'ark-chat-thinking' }, h('span', { className: 'ark-spinner' }), t('detailLoading')),
        error && h(ErrorNotice, { message: error.message, diagnostic: error.diagnostic, t }),
        messages.map((message) => h('article', { className: `ark-message ark-message-${message.role}`, key: message.id },
          h('div', { className: 'ark-message-bubble' }, message.text))),
        ['queued', 'running'].includes(task.status) && h('div', { className: 'ark-chat-thinking', role: 'status' },
          h('span', { className: 'ark-spinner' }), t('thinking')),
        task.error && h('div', { className: 'ark-notice ark-notice-error', role: 'alert' },
          h('strong', null, t('taskError')), h('p', null, t('taskErrorHint'))),
        h('div', { ref: endRef, 'aria-hidden': 'true' }),
        h('div', { className: 'ark-chat-technical' }, h(TechnicalDetails, { task, events, streamStatus, t })));
    }

    function ChatComposer({ draft, setDraft, onSend, sending, busy, t }) {
      const disabled = sending || busy || !draft.trim();
      return h('div', { className: 'ark-composer-area' },
        h('form', { className: 'ark-composer', onSubmit: (event) => { event.preventDefault(); if (!disabled) onSend(); } },
          h('textarea', {
            value: draft,
            rows: 2,
            maxLength: 20000,
            placeholder: t('messagePlaceholder'),
            'aria-label': t('messagePlaceholder'),
            onChange: (event) => setDraft(event.target.value),
            onKeyDown: (event) => {
              if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent?.isComposing) {
                event.preventDefault();
                if (!disabled) onSend();
              }
            },
          }),
          h('button', { type: 'submit', className: 'ark-button ark-button-primary ark-send', disabled, title: t('send'), 'aria-label': t('send') },
            sending ? h('span', { className: 'ark-spinner' }) : h(Icon, { name: 'arrowRight' }))));
    }

    function Workspace(props) {
      const [revision, setRevision] = useState(0);
      const restart = useCallback(() => setRevision((value) => value + 1), []);
      return h(ChatWorkspace, { ...props, key: revision, onRestart: restart });
    }

    function ChatWorkspace({ t, onClose, onRestart }) {
      const [phase, setPhase] = useState('checking');
      const [status, setStatus] = useState({ service: 'checking', authenticated: false, user: null, supportsSse: false });
      const [loginWaiting, setLoginWaiting] = useState(false);
      const [loginUrl, setLoginUrl] = useState('');
      const [pageError, setPageError] = useState('');
      const [tasks, setTasks] = useState([]);
      const [nextCursor, setNextCursor] = useState(null);
      const nextCursorRef = useRef(null);
      const [listLoading, setListLoading] = useState(false);
      const listInFlight = useRef(false);
      const listRequestIdRef = useRef(0);
      const [selectedId, setSelectedId] = useState(null);
      const selectedIdRef = useRef(null);
      selectedIdRef.current = selectedId;
      const [currentTask, setCurrentTask] = useState(null);
      const [events, setEvents] = useState([]);
      const [detailLoading, setDetailLoading] = useState(false);
      const [detailError, setDetailError] = useState('');
      const [detailRevision, setDetailRevision] = useState(0);
      const [streamStatus, setStreamStatus] = useState('idle');
      const [historyOpen, setHistoryOpen] = useState(() => !historyIsNarrow());
      const historyNarrowRef = useRef(historyIsNarrow());
      const historyPreferenceRef = useRef(!historyNarrowRef.current);
      const [draft, setDraft] = useState('');
      const [sending, setSending] = useState(false);
      const [chatError, setChatError] = useState('');
      const messageKeyRef = useRef(makeIdempotencyKey());
      const userId = workspaceUserId(status.user);
      const supportsSse = supportsServerSse(status);
      const activeUserIdRef = useRef(null);
      const restoredUserRef = useRef(null);
      const authEpochRef = useRef(0);

      const resetWorkspaceData = useCallback(() => {
        authEpochRef.current += 1;
        listRequestIdRef.current += 1;
        listInFlight.current = false;
        activeUserIdRef.current = null;
        setListLoading(false);
        setTasks([]);
        nextCursorRef.current = null;
        setNextCursor(null);
        selectedIdRef.current = null;
        setSelectedId(null);
        setCurrentTask(null);
        setEvents([]);
        setDetailLoading(false);
        setDetailError('');
        setStreamStatus('idle');
        setChatError('');
        setDraft('');
        messageKeyRef.current = makeIdempotencyKey();
      }, []);

      const onUnauthorized = useCallback(() => {
        resetWorkspaceData();
        restoredUserRef.current = null;
        setPhase('login');
        setStatus((previous) => ({ ...previous, authenticated: false, user: null, supportsSse: false }));
        setLoginWaiting(false);
        setLoginUrl('');
      }, [resetWorkspaceData]);

      const refreshStatus = useCallback(async () => {
        try {
          const data = await api(API.status);
          setStatus(data);
          setPhase(data.authenticated ? 'ready' : 'login');
          if (data.authenticated) {
            setLoginWaiting(false);
            setPageError('');
          } else if (data.service === 'unavailable') {
            onUnauthorized();
            setPageError({ message: t('serviceUnavailable'), diagnostic: '' });
          } else if (data.feishuConfigured === false) {
            onUnauthorized();
            setPageError({ message: t('feishuUnavailable'), diagnostic: '' });
          } else {
            onUnauthorized();
          }
        } catch (error) {
          if (error.status === 401) onUnauthorized();
          else {
            setStatus((previous) => ({ ...previous, service: 'unavailable' }));
            setPhase('login');
            setPageError({ message: t('serviceUnavailable'), diagnostic: diagnosticText(error) });
          }
        }
      }, [onUnauthorized, t]);

      const startLogin = useCallback(async () => {
        if (status.service !== 'ok' || status.feishuConfigured === false) return;
        setLoginWaiting(true);
        setLoginUrl('');
        setPageError('');
        const popup = window.open('about:blank', 'arkCloudAgentFeishuLogin', 'width=1040,height=780');
        try {
          const data = await api(API.loginStart);
          setLoginUrl(data.url);
          if (popup && !popup.closed) popup.location.replace(data.url);
          else if (!window.open(data.url, '_blank')) throw new Error('popup_blocked');
        } catch (error) {
          if (popup && !popup.closed) popup.close();
          setLoginWaiting(false);
          setPageError(error?.message === 'popup_blocked'
            ? { message: t('loginPopupBlocked'), diagnostic: '' }
            : { message: t('requestFailed'), diagnostic: diagnosticText(error) });
        }
      }, [status.service, status.feishuConfigured, t]);

      useEffect(() => {
        void refreshStatus();
        const timer = window.setInterval(() => { if (!document.hidden) void refreshStatus(); }, 30000);
        return () => window.clearInterval(timer);
      }, [refreshStatus]);

      useEffect(() => {
        if (!loginWaiting || phase !== 'login') return undefined;
        const timer = window.setInterval(() => { void refreshStatus(); }, 1500);
        return () => window.clearInterval(timer);
      }, [loginWaiting, phase, refreshStatus]);

      const loadTasks = useCallback(async ({ append = false, silent = false } = {}) => {
        if (listInFlight.current) return;
        const requestId = listRequestIdRef.current + 1;
        listRequestIdRef.current = requestId;
        const requestUserId = activeUserIdRef.current;
        listInFlight.current = true;
        if (!silent) setListLoading(true);
        try {
          const params = new URLSearchParams({ limit: '100' });
          if (append && nextCursorRef.current) params.set('cursor', nextCursorRef.current);
          const data = await api(`${API.tasks}?${params}`);
          if (requestId !== listRequestIdRef.current || requestUserId !== activeUserIdRef.current) return;
          const incoming = Array.isArray(data.tasks) ? data.tasks : [];
          setTasks((previous) => append
            ? [...previous, ...incoming.filter((task) => !previous.some((item) => String(item.id) === String(task.id)))]
            : incoming);
          nextCursorRef.current = data.next_cursor || null;
          setNextCursor(nextCursorRef.current);
        } catch (error) {
          if (requestId !== listRequestIdRef.current || requestUserId !== activeUserIdRef.current) return;
          if (error.status === 401) onUnauthorized();
        } finally {
          if (requestId === listRequestIdRef.current) {
            listInFlight.current = false;
            setListLoading(false);
          }
        }
      }, [onUnauthorized]);

      useEffect(() => {
        if (phase !== 'ready') return;
        if (!userId) {
          if (activeUserIdRef.current) {
            resetWorkspaceData();
            restoredUserRef.current = null;
          }
          return;
        }
        if (restoredUserRef.current === userId) return;
        resetWorkspaceData();
        restoredUserRef.current = userId;
        activeUserIdRef.current = userId;
        const saved = readWorkspaceUiState(userId);
        const narrow = historyIsNarrow();
        historyNarrowRef.current = narrow;
        const history = resolveHistoryOpen(saved.historyOpen, narrow);
        historyPreferenceRef.current = history.preference;
        setHistoryOpen(history.open);
        writeWorkspaceUiState(userId, { selectedId: saved.selectedId });
        if (saved.selectedId) {
          selectedIdRef.current = saved.selectedId;
          setSelectedId(saved.selectedId);
        }
      }, [phase, userId, resetWorkspaceData]);

      useEffect(() => {
        if (phase !== 'ready' || !userId) return undefined;
        nextCursorRef.current = null;
        setNextCursor(null);
        void loadTasks();
        const timer = window.setInterval(() => { if (!document.hidden) void loadTasks({ silent: true }); }, 7000);
        return () => window.clearInterval(timer);
      }, [phase, userId, loadTasks]);

      const invalidateSelectedTask = useCallback((taskId) => {
        const id = String(taskId);
        if (selectedIdRef.current !== id) return;
        writeWorkspaceUiState(activeUserIdRef.current, { selectedId: null });
        selectedIdRef.current = null;
        setSelectedId(null);
        setCurrentTask(null);
        setEvents([]);
        setDetailLoading(false);
        setDetailError('');
        setStreamStatus('idle');
        setChatError('');
        setTasks((previous) => previous.filter((task) => String(task.id) !== id));
      }, []);

      useEffect(() => {
        if (phase !== 'ready' || !userId || !selectedId) {
          setStreamStatus('idle');
          return undefined;
        }
        let active = true;
        let after = 0;
        let source = null;
        let retryTimer = null;
        let eventFetchInFlight = false;
        let missingInvalid = false;
        const controller = new AbortController();
        const seen = new Set();
        setDetailLoading(false);
        setDetailError('');
        setEvents([]);
        setStreamStatus(supportsSse ? 'connecting' : 'polling');

        const markMissing = () => {
          if (missingInvalid) return;
          missingInvalid = true;
          active = false;
          invalidateSelectedTask(selectedId);
        };

        const ingest = (incoming, nextAfter) => {
          if (!active) return;
          const additions = [];
          for (const event of incoming) {
            if (!event || typeof event !== 'object') continue;
            const key = event.id !== undefined && event.id !== null
              ? `id:${event.id}`
              : `fallback:${event.type}|${event.created_at}|${event.message}|${payloadText(event.payload)}`;
            if (!seen.has(key)) { seen.add(key); additions.push(event); }
            const numeric = Number(event.id);
            if (Number.isSafeInteger(numeric) && numeric >= 0) after = Math.max(after, numeric);
          }
          const cursor = Number(nextAfter);
          if (Number.isFinite(cursor)) after = Math.max(after, cursor);
          if (additions.length) setEvents((previous) => [...previous, ...additions].sort((a, b) => Number(a.id) - Number(b.id)));
        };

        const fetchDetail = async () => {
          try {
            const data = await api(`${API.task}?id=${encodeURIComponent(selectedId)}`, { signal: controller.signal });
            if (!active) return;
            if (!data.task) { markMissing(); return; }
            setCurrentTask(data.task || null);
            setDetailLoading(false);
            setDetailError('');
            if (data.task) setTasks((previous) => previous.map((task) => String(task.id) === selectedId ? { ...task, ...data.task } : task));
          } catch (error) {
            if (!active || error.name === 'AbortError') return;
            if (isMissingTaskError(error)) markMissing();
            else if (error.status === 401) { active = false; onUnauthorized(); }
            else setDetailError({ message: t('detailError'), diagnostic: diagnosticText(error) });
          }
        };

        const fetchEvents = async () => {
          if (!active || eventFetchInFlight) return;
          eventFetchInFlight = true;
          try {
            let hasMore = false;
            let pages = 0;
            do {
              const data = await api(`${API.events}?id=${encodeURIComponent(selectedId)}&after=${after}&limit=500`, { signal: controller.signal });
              if (!active) return;
              ingest(Array.isArray(data.events) ? data.events : [], data.next_after);
              hasMore = Boolean(data.has_more);
              pages += 1;
            } while (hasMore && pages < 20 && active);
          } catch (error) {
            if (!active || error.name === 'AbortError') return;
            if (isMissingTaskError(error)) markMissing();
            else if (error.status === 401) { active = false; onUnauthorized(); }
            else setStreamStatus((previous) => previous === 'live' ? previous : 'polling');
          } finally { eventFetchInFlight = false; }
        };

        const openStream = () => {
          if (!active) return;
          if (!supportsSse || typeof window.EventSource !== 'function') { setStreamStatus('polling'); return; }
          if (source) source.close();
          const EventSourceImpl = window.EventSource;
          const nextSource = new EventSourceImpl(`${API.events}?id=${encodeURIComponent(selectedId)}&after=${after}&stream=1`, { withCredentials: true });
          source = nextSource;
          nextSource.onopen = () => { if (active && source === nextSource) setStreamStatus('live'); };
          nextSource.addEventListener('task-event', (message) => {
            if (!active || source !== nextSource) return;
            try {
              ingest([JSON.parse(message.data)]);
              const cursor = Number(message.lastEventId);
              if (Number.isSafeInteger(cursor) && cursor >= 0) after = Math.max(after, cursor);
            } catch { /* Ignore malformed event. */ }
          });
          nextSource.onerror = () => {
            if (!active || source !== nextSource) return;
            nextSource.close();
            source = null;
            setStreamStatus('reconnecting');
            void fetchEvents();
            retryTimer = window.setTimeout(openStream, 2000);
          };
        };

        void fetchDetail();
        void fetchEvents().finally(() => {
          if (!active) return;
          if (supportsSse) openStream();
          else setStreamStatus('polling');
        });
        const poll = window.setInterval(() => {
          if (document.hidden || !active) return;
          void fetchDetail();
          if (!source) void fetchEvents();
        }, 3000);
        return () => {
          active = false;
          controller.abort();
          if (source) source.close();
          if (retryTimer) window.clearTimeout(retryTimer);
          window.clearInterval(poll);
        };
      }, [phase, userId, selectedId, detailRevision, supportsSse, invalidateSelectedTask, onUnauthorized, t]);

      useEffect(() => {
        const onKeyDown = (event) => {
          if (event.repeat || event.shiftKey || event.altKey || !(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'r') return;
          event.preventDefault();
          event.stopPropagation();
          onRestart();
        };
        window.addEventListener('keydown', onKeyDown, true);
        return () => window.removeEventListener('keydown', onKeyDown, true);
      }, [onRestart]);

      useEffect(() => {
        const onHistoryResize = () => {
          const narrow = historyIsNarrow();
          if (narrow === historyNarrowRef.current) return;
          historyNarrowRef.current = narrow;
          setHistoryOpen(narrow ? false : historyPreferenceRef.current);
        };
        window.addEventListener('resize', onHistoryResize);
        return () => window.removeEventListener('resize', onHistoryResize);
      }, []);

      const selectTask = (task) => {
        const id = normalizeSelectedId(task?.id);
        if (!id) return;
        selectedIdRef.current = id;
        setSelectedId(id);
        setCurrentTask(task);
        setEvents([]);
        setChatError('');
        setHistoryOpen((open) => historyOpenAfterNavigation(historyNarrowRef.current, open));
        writeWorkspaceUiState(activeUserIdRef.current, { selectedId: id });
      };

      const newChat = () => {
        selectedIdRef.current = null;
        setSelectedId(null);
        setCurrentTask(null);
        setEvents([]);
        setChatError('');
        setHistoryOpen((open) => historyOpenAfterNavigation(historyNarrowRef.current, open));
        setDraft('');
        writeWorkspaceUiState(activeUserIdRef.current, { selectedId: null });
      };

      const toggleHistory = () => {
        const next = !historyOpen;
        historyPreferenceRef.current = next;
        setHistoryOpen(next);
        writeWorkspaceUiState(activeUserIdRef.current, { historyOpen: next });
      };

      const closeHistory = () => {
        historyPreferenceRef.current = false;
        setHistoryOpen(false);
        writeWorkspaceUiState(activeUserIdRef.current, { historyOpen: false });
      };

      const sendChatMessage = async () => {
        const prompt = draft.trim();
        if (!prompt || sending) return;
        if (currentTask && ['queued', 'running'].includes(currentTask.status)) {
          setChatError({ message: t('replyBusy'), diagnostic: '' });
          return;
        }
        setSending(true);
        setChatError('');
        const submittedFromId = selectedId;
        const submitEpoch = authEpochRef.current;
        const submitUserId = activeUserIdRef.current;
        const isCurrentConversation = () => submitEpoch === authEpochRef.current
          && submitUserId === activeUserIdRef.current
          && selectedIdRef.current === submittedFromId;
        try {
          const isReply = Boolean(submittedFromId);
          const path = isReply ? `${API.messages}?id=${encodeURIComponent(submittedFromId)}` : API.tasks;
          const payload = isReply ? { prompt } : { prompt, idempotency_key: messageKeyRef.current };
          const data = await api(path, postOptions(payload));
          if (!data.task?.id) throw new ApiError(t('sendFailed'), 0, data);
          if (isCurrentConversation()) {
            setTasks((previous) => [data.task, ...previous.filter((item) => String(item.id) !== String(data.task.id))]);
            const taskId = String(data.task.id);
            selectedIdRef.current = taskId;
            setDraft('');
            messageKeyRef.current = makeIdempotencyKey();
            setSelectedId(taskId);
            setCurrentTask(data.task);
            setEvents([]);
            setDetailRevision((value) => value + 1);
            writeWorkspaceUiState(submitUserId, { selectedId: taskId });
          }
          if (submitEpoch === authEpochRef.current && submitUserId === activeUserIdRef.current) {
            void loadTasks({ silent: true });
          }
        } catch (error) {
          if (error.status === 401 && submitEpoch === authEpochRef.current && submitUserId === activeUserIdRef.current) onUnauthorized();
          else if (isCurrentConversation()) {
            setChatError(isLarkAuthorizationError(error) ? {
              message: t('larkAuthorizationRequired'),
              diagnostic: '',
              authorizationUrl: larkAuthorizationUrl(error),
              retryAfterAuthorization: true,
            } : { message: t('sendFailed'), diagnostic: diagnosticText(error) });
          }
        } finally { setSending(false); }
      };

      const serviceOnline = status.service === 'ok';
      const serviceChecking = phase === 'checking' || status.service === 'checking';
      const userName = status.user?.name || t('user');
      const userInitial = Array.from(userName.trim())[0] || '·';
      const serviceText = serviceOnline ? t('serviceOk') : serviceChecking ? t('checking') : t('serviceDown');
      const accountLabel = phase === 'ready' ? `${userName} · ${serviceText}` : serviceText;
      return h('section', { className: 'ark-page', 'aria-label': t('panelTitle'), 'data-ark-workspace': 'true' },
        h('style', null, STYLE),
        h('header', { className: 'ark-header', 'data-window-drag': '' },
          h('div', { className: 'ark-header-left' },
            h('button', { className: 'ark-button ark-button-secondary', onClick: onClose }, h(Icon, { name: 'arrowLeft' }), t('back')),
            h(phase === 'ready' ? 'button' : 'div', {
              className: `ark-brand${phase === 'ready' ? ' ark-brand-button' : ''}`,
              ...(phase === 'ready' ? {
                type: 'button',
                onClick: newChat,
                title: t('brandHome'),
                'aria-label': t('brandHome'),
                'data-ark-brand': 'home',
              } : {}),
            }, h('span', { className: 'ark-brand-mark' }, h(CloudMark, { size: 23 })), h('span', null, t('panelTitle'))),
            phase === 'ready' && h('div', { className: 'ark-chat-header-actions' },
              !historyOpen && h('button', { className: 'ark-button', onClick: toggleHistory, 'aria-label': t('history'), 'aria-expanded': historyOpen }, h(Icon, { name: 'inbox' }), h('span', null, t('history'))),
              h('button', { className: 'ark-button', onClick: newChat, 'aria-label': t('newChat') }, h(Icon, { name: 'plus' }), h('span', null, t('newChat'))))),
          h('div', { className: 'ark-header-right' },
            h('button', { className: 'ark-button ark-button-secondary', onClick: onRestart, title: t('refreshWorkspaceHint'), 'aria-label': t('refreshWorkspace'), 'data-ark-refresh': 'workspace' }, h(Icon, { name: 'refresh' }), h('span', null, t('refreshWorkspace'))),
            h('div', { className: 'ark-account', role: 'group', 'aria-label': accountLabel, title: accountLabel },
              phase === 'ready' && h('span', { className: 'ark-account-avatar', 'aria-hidden': 'true' }, userInitial),
              phase === 'ready' && h('span', { className: 'ark-user-name ark-account-name', title: userName }, userName),
              phase === 'ready' && h('span', { className: 'ark-account-divider', 'aria-hidden': 'true' }),
              h('span', { className: 'ark-service' }, h('span', { className: `ark-dot ${serviceOnline ? 'ark-dot-live' : serviceChecking ? 'ark-dot-pending' : 'ark-dot-error'}` }), h('span', null, serviceText))))),
        phase === 'checking' && h('div', { className: 'ark-center' }, h('div', { className: 'ark-login-wait', role: 'status' }, h('span', { className: 'ark-spinner' }), t('checking'))),
        phase === 'login' && h('div', { className: 'ark-center' }, h('main', { className: 'ark-login' },
          h('div', { className: 'ark-login-icon' }, h(CloudMark, { size: 42 })),
          h('h1', null, t('loginTitle')), h('p', null, t('loginIntro')),
          pageError && h(ErrorNotice, { message: pageError.message, diagnostic: pageError.diagnostic, t }),
          loginWaiting && h('div', { className: 'ark-login-wait', role: 'status' }, h('span', { className: 'ark-spinner' }), h('span', null, t('loginWaiting'))),
          loginWaiting && loginUrl && h('a', { className: 'ark-button ark-button-secondary', href: loginUrl, target: '_blank', rel: 'noopener noreferrer' }, t('openAuthorization')),
          h('button', { className: 'ark-button ark-button-primary', disabled: !serviceOnline || status.feishuConfigured === false, onClick: () => void startLogin() }, h(Icon, { name: 'arrowRight' }), loginWaiting ? t('loginAgain') : t('loginButton')),
          !serviceOnline && h('button', { className: 'ark-button ark-button-secondary', onClick: () => { setPhase('checking'); void refreshStatus(); } }, h(Icon, { name: 'refresh' }), t('retry')))),
        phase === 'ready' && h('main', { className: 'ark-chat-shell' },
          historyOpen && h('aside', { className: 'ark-history', 'aria-label': t('history') },
            h('div', { className: 'ark-history-head' }, h('h2', null, t('history')), h('button', { className: 'ark-icon-button', onClick: closeHistory, 'aria-label': t('closeHistory') }, h(Icon, { name: 'close' }))),
            h('div', { className: 'ark-history-list' },
              tasks.length === 0 ? h('div', { className: 'ark-empty' }, h('p', null, t('noTasks'))) : tasks.map((task) => h('button', { key: task.id, className: `ark-history-item ${selectedId === String(task.id) ? 'ark-history-item-selected' : ''}`, onClick: () => selectTask(task) }, h('span', { className: 'ark-history-title' }, taskTitle(task, t)), h('time', { className: 'ark-history-time' }, relativeTime(task.updated_at || task.created_at, t)))),
              nextCursor && h('button', { className: 'ark-button', disabled: listLoading, onClick: () => { void loadTasks({ append: true }); } }, t('loadMore')))),
          h('section', { className: 'ark-chat-column', 'aria-label': currentTask ? taskTitle(currentTask, t) : t('newChat') },
            h('div', { className: 'ark-chat-scroll' },
              chatError && h('div', { className: 'ark-chat-content' }, h(ErrorNotice, {
                message: chatError.message, diagnostic: chatError.diagnostic, t,
                authorizationUrl: chatError.authorizationUrl,
                onRetry: chatError.retryAfterAuthorization ? () => { void sendChatMessage(); } : null,
                retrying: sending,
              })),
              h(ChatConversation, { task: currentTask, events, streamStatus, loading: detailLoading, error: detailError, t })),
            h(ChatComposer, { draft, setDraft, onSend: sendChatMessage, sending, busy: Boolean(currentTask && ['queued', 'running'].includes(currentTask.status)), t }))),
      );
    }

    function PanelIcon({ size = 16 }) {
      return h(CloudMark, { size });
    }

    return {
      inject: ['slots', 'locale', 'layout'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'ark-cloud-agent: dictionaries');
        const translate = ctx.locale.bind(NS);
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
          locale: NS,
          inject: () => ({ onClose: () => ctx.layout.selectPanel(null) }),
        }, Workspace));
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 20,
          label: () => translate('panelTitle'),
          locale: NS,
        }, PanelIcon));
        ctx.effect(() => () => {
          if (ctx.layout.panelInfo.getSnapshot().activePanelId === PANEL_ID) ctx.layout.selectPanel(null);
        }, 'ark-cloud-agent: leave owned panel on unload');
      },
    };
  },
});
