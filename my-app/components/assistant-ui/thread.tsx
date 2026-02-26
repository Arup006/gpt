import React from "react";
import {
  ComposerAttachments,
  UserMessageAttachments,
} from "@/components/assistant-ui/attachment";
import { MarkdownText } from "@/components/assistant-ui/markdown-text";
import { ToolFallback } from "@/components/assistant-ui/tool-fallback";
import { TooltipIconButton } from "@/components/assistant-ui/tooltip-icon-button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ModelContext } from "@/app/assistant";
import {
  ActionBarMorePrimitive,
  ActionBarPrimitive,
  AuiIf,
  BranchPickerPrimitive,
  ComposerPrimitive,
  ErrorPrimitive,
  MessagePrimitive,
  SuggestionPrimitive,
  ThreadPrimitive,
} from "@assistant-ui/react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  DownloadIcon,
  MoreHorizontalIcon,
  PencilIcon,
  RefreshCwIcon,
  SquareIcon,
  Settings,
} from "lucide-react";
import type { FC } from "react";

export const Thread: FC = () => {
  const [settingsOpen, setSettingsOpen] = React.useState(false);
  const { selectedModel, setSelectedModel } = React.useContext(ModelContext);

  return (
    <div className="relative w-full h-full overflow-hidden bg-page">
      <ThreadPrimitive.Root
        className="aui-root aui-thread-root @container flex h-full flex-col items-center justify-center transition-smooth"
        style={{
          ["--thread-max-width" as string]: "48rem",
        }}
      >
        <ThreadPrimitive.Viewport
          turnAnchor="top"
          className="aui-thread-viewport relative flex flex-1 flex-col items-center justify-center overflow-x-auto overflow-y-auto scroll-smooth px-4 w-full"
        >
          <AuiIf condition={(s) => s.thread.isEmpty}>
            <ThreadHero />
          </AuiIf>

          <ThreadPrimitive.Messages
            components={{
              UserMessage,
              EditComposer,
              AssistantMessage,
            }}
          />

          <ThreadPrimitive.ViewportFooter className="aui-thread-viewport-footer header-base sticky bottom-0 mx-auto mt-auto flex w-full max-w-3xl flex-col gap-2 overflow-visible rounded-t-2xl px-4 py-3 transition-smooth dark:glass">
            <ThreadScrollToBottom />
            <Composer modelValue={selectedModel} onModelChange={setSelectedModel} />
          </ThreadPrimitive.ViewportFooter>
        </ThreadPrimitive.Viewport>
      </ThreadPrimitive.Root>

      {/* Settings Button - Bottom Left */}
      <button
        onClick={() => setSettingsOpen(!settingsOpen)}
        className="fixed bottom-6 left-6 p-3 rounded-full transition-fast z-40 btn-neutral hover:shadow-lg hover-lift"
        aria-label="Settings"
      >
        <Settings size={20} className="icon-neutral" />
      </button>

      {/* Settings Modal */}
      {settingsOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 transition-smooth">
          <div className="rounded-2xl p-7 w-96 shadow-premium-lg transition-smooth bg-surface dark:glass border border-neutral">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-premium-lg text-primary">Settings</h2>
              <button
                onClick={() => setSettingsOpen(false)}
                className="transition-fast icon-neutral hover:icon-active"
              >
                ✕
              </button>
            </div>

            {/* Model Selector */}
            <div>
              <h3 className="text-sm font-semibold mb-4 text-primary text-premium">AI Model</h3>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full input-base rounded-lg px-4 py-3 focus:outline-none font-bold text-base bg-muted dark:bg-muted/50 text-foreground dark:text-cyan-300 border border-border dark:border-cyan-500/30 hover:border-cyan-400/50 dark:hover:border-cyan-400 transition-colors"
                style={{
                  fontFamily: "'Courier New', 'Monaco', monospace",
                  letterSpacing: "0.5px",
                }}
              >
                <option value="google" style={{ backgroundColor: "#1f2937", color: "#06b6d4", fontFamily: "'Courier New', 'Monaco', monospace", fontWeight: "600" }}>Nova</option>
                <option value="groq" style={{ backgroundColor: "#1f2937", color: "#06b6d4", fontFamily: "'Courier New', 'Monaco', monospace", fontWeight: "600" }}>Phonicx</option>
                <option value="cohere" style={{ backgroundColor: "#1f2937", color: "#06b6d4", fontFamily: "'Courier New', 'Monaco', monospace", fontWeight: "600" }}>Nexus</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ThreadScrollToBottom: FC = () => {
  return (
    <ThreadPrimitive.ScrollToBottom asChild>
      <TooltipIconButton
        tooltip="Scroll to bottom"
        variant="outline"
        className="aui-thread-scroll-to-bottom absolute -top-12 z-10 self-center rounded-full p-4 disabled:invisible dark:bg-background dark:hover:bg-accent"
      >
        <ArrowDownIcon />
      </TooltipIconButton>
    </ThreadPrimitive.ScrollToBottom>
  );
};


// Hero/Empty State with PROX-N logo and suggested prompts
const ThreadHero: FC = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full max-w-3xl mx-auto px-4">
      {/* PROX-N Logo with Floating Animation */}
      <div className="mb-8 flex items-center justify-center relative">
        <div className="absolute inset-0 rounded-full bg-cyan-400/10 dark:bg-cyan-500/20 blur-2xl animate-glow" />
        <img
          src="/logo.svg"
          alt="PROX-N Logo"
          className="w-28 h-28 rounded-full object-cover shadow-lg border-2 border-cyan-200 dark:border-cyan-600 bg-surface float relative z-10 transition-smooth"
          draggable="false"
        />
      </div>
      
      <h1 className="text-4xl md:text-5xl font-bold text-center text-premium-lg text-primary mb-4 tracking-tight">
        Welcome to PROX-N
      </h1>
      <p className="text-lg md:text-xl text-center text-secondary mb-8 max-w-2xl leading-relaxed">
        Your AI-powered chat assistant for Swami Vivekananda University. Let's explore together.
      </p>
    </div>
  );
};

const HeroPrompt: FC<{ text: string }> = ({ text }) => (
  <button
    className="px-6 py-3 rounded-2xl bg-[#181828] hover:bg-[#23234d] text-[#7f5af0] font-semibold shadow-lg transition-all duration-200 border border-[#23234d] text-base md:text-lg"
    // TODO: Wire up to send prompt
    type="button"
  >
    {text}
  </button>
);

const ThreadSuggestions: FC = () => {
  return (
    <div className="aui-thread-welcome-suggestions grid w-full @md:grid-cols-2 gap-2 pb-4">
      <ThreadPrimitive.Suggestions
        components={{
          Suggestion: ThreadSuggestionItem,
        }}
      />
    </div>
  );
};

const ThreadSuggestionItem: FC = () => {
  return (
    <div className="aui-thread-welcome-suggestion-display fade-in slide-in-from-bottom-2 @md:nth-[n+3]:block nth-[n+3]:hidden animate-in fill-mode-both duration-200">
      <SuggestionPrimitive.Trigger send asChild>
        <Button
          variant="ghost"
          className="aui-thread-welcome-suggestion h-auto w-full @md:flex-col flex-wrap items-start justify-start gap-1 rounded-2xl border px-4 py-3 text-left text-sm transition-colors hover:bg-muted"
        >
          <span className="aui-thread-welcome-suggestion-text-1 font-medium">
            <SuggestionPrimitive.Title />
          </span>
          <span className="aui-thread-welcome-suggestion-text-2 text-muted-foreground">
            <SuggestionPrimitive.Description />
          </span>
        </Button>
      </SuggestionPrimitive.Trigger>
    </div>
  );
};

const Composer: FC<{ modelValue: string; onModelChange: (model: string) => void }> = ({ modelValue, onModelChange }) => {
  // modelValue is now received from parent and already connected to API via context
  return (
    <ComposerPrimitive.Root className="aui-composer-root relative flex w-full flex-col">

      <ComposerPrimitive.AttachmentDropzone className="aui-composer-attachment-dropzone card-base dark:glass flex w-full flex-col rounded-xl border px-3 py-2 outline-none transition-fast has-[textarea:focus-visible]:ring-2 has-[textarea:focus-visible]:ring-cyan-400/50 dark:has-[textarea:focus-visible]:ring-cyan-400/50 card-interactive shadow-sm">
        <ComposerAttachments />
        <ComposerPrimitive.Input
          placeholder="Ask me anything..."
          className="aui-composer-input w-full resize-none bg-transparent px-0 py-0 text-sm outline-none placeholder:opacity-50 focus-visible:ring-0 font-medium text-primary max-h-28 min-h-12"
          rows={1}
          autoFocus
          aria-label="Message input"
        />
        <ComposerAction />
      </ComposerPrimitive.AttachmentDropzone>
    </ComposerPrimitive.Root>
  );
};

const ComposerAction: FC = () => {
  return (
    <div className="aui-composer-action-wrapper relative mx-0 mt-1 flex items-center justify-end gap-2">
      <AuiIf condition={(s) => !s.thread.isRunning}>
        <ComposerPrimitive.Send asChild>
          <TooltipIconButton
            tooltip="Send message"
            side="bottom"
            type="submit"
            variant="default"
            size="icon"
            className="aui-composer-send size-8 rounded-lg btn-primary transition-fast shadow-sm hover-lift"
            aria-label="Send message"
          >
            <ArrowUpIcon className="aui-composer-send-icon size-4" />
          </TooltipIconButton>
        </ComposerPrimitive.Send>
      </AuiIf>
      <AuiIf condition={(s) => s.thread.isRunning}>
        <ComposerPrimitive.Cancel asChild>
          <Button
            type="button"
            variant="default"
            size="icon"
            className="aui-composer-cancel size-8 rounded-lg bg-red-500 hover:bg-red-600 text-white transition-fast shadow-sm hover-lift"
            aria-label="Stop generating"
          >
            <SquareIcon className="aui-composer-cancel-icon size-3 fill-current" />
          </Button>
        </ComposerPrimitive.Cancel>
      </AuiIf>
    </div>
  );
};

const MessageError: FC = () => {
  return (
    <MessagePrimitive.Error>
      <ErrorPrimitive.Root className="aui-message-error-root mt-3 rounded-xl glass glass-strong bg-red-500/10 px-4 py-3 text-red-600 dark:text-red-400 text-sm shadow-premium border border-red-500/20">
        <ErrorPrimitive.Message className="aui-message-error-message line-clamp-2 font-medium" />
      </ErrorPrimitive.Root>
    </MessagePrimitive.Error>
  );
};

const AssistantMessage: FC = () => {
  return (
    <MessagePrimitive.Root
      className="aui-assistant-message-root fade-in slide-in-from-bottom-1 relative mx-auto w-full max-w-(--thread-max-width) animate-in py-3 duration-150"
      data-role="assistant"
    >
      <div className="aui-assistant-message-content wrap-break-word px-4 py-3 rounded-2xl card-base dark:glass shadow-sm mx-2 text-primary leading-relaxed">
        <MessagePrimitive.Parts
          components={{
            Text: MarkdownText,
            tools: { Fallback: ToolFallback },
          }}
        />
        <MessageError />
      </div>

      <div className="aui-assistant-message-footer mt-3 ml-2 flex gap-2">
        <BranchPicker />
        <AssistantActionBar />
      </div>
    </MessagePrimitive.Root>
  );
};

const AssistantActionBar: FC = () => {
  return (
    <ActionBarPrimitive.Root
      hideWhenRunning
      autohide="not-last"
      autohideFloat="single-branch"
      className="aui-assistant-action-bar-root col-start-3 row-start-2 -ml-1 flex gap-2 text-secondary data-floating:bg-surface dark:data-floating:glass data-floating:rounded-xl data-floating:p-2 data-floating:shadow-lg border border-neutral"
    >
      <ActionBarPrimitive.Copy asChild>
        <TooltipIconButton tooltip="Copy" className="icon-neutral transition-fast hover-lift">
          <AuiIf condition={(s) => s.message.isCopied}>
            <CheckIcon className="icon-active" />
          </AuiIf>
          <AuiIf condition={(s) => !s.message.isCopied}>
            <CopyIcon />
          </AuiIf>
        </TooltipIconButton>
      </ActionBarPrimitive.Copy>
      <ActionBarPrimitive.Reload asChild>
        <TooltipIconButton tooltip="Refresh" className="icon-neutral transition-fast hover-lift">
          <RefreshCwIcon />
        </TooltipIconButton>
      </ActionBarPrimitive.Reload>
      <ActionBarMorePrimitive.Root>
        <ActionBarMorePrimitive.Trigger asChild>
          <TooltipIconButton
            tooltip="More"
            className="icon-neutral hover:icon-active transition-fast data-[state=open]:bg-surface"
          >
            <MoreHorizontalIcon />
          </TooltipIconButton>
        </ActionBarMorePrimitive.Trigger>
        <ActionBarMorePrimitive.Content
          side="bottom"
          align="start"
          className="aui-action-bar-more-content z-50 min-w-32 overflow-hidden rounded-lg card-base dark:glass shadow-lg border border-neutral"
        >
          <ActionBarPrimitive.ExportMarkdown asChild>
            <ActionBarMorePrimitive.Item className="aui-action-bar-more-item flex cursor-pointer select-none items-center gap-2 rounded-lg px-3 py-2 text-sm outline-none transition-fast hover:bg-cyan-100 dark:hover:bg-cyan-900/20 focus:bg-cyan-100 dark:focus:bg-cyan-900/20 text-primary">
              <DownloadIcon className="size-4 icon-neutral" />
              Export as Markdown
            </ActionBarMorePrimitive.Item>
          </ActionBarPrimitive.ExportMarkdown>
        </ActionBarMorePrimitive.Content>
      </ActionBarMorePrimitive.Root>
    </ActionBarPrimitive.Root>
  );
};

const UserMessage: FC = () => {
  return (
    <MessagePrimitive.Root
      className="aui-user-message-root fade-in slide-in-from-bottom-1 mx-auto grid w-full max-w-(--thread-max-width) animate-in auto-rows-auto grid-cols-[minmax(72px,1fr)_auto] content-start gap-y-2 px-2 py-3 duration-150 [&:where(>*)]:col-start-2"
      data-role="user"
    >
      <UserMessageAttachments />

      <div className="aui-user-message-content-wrapper relative col-start-2 min-w-0">
        <div className="aui-user-message-content wrap-break-word rounded-2xl card-base dark:glass px-4 py-3 text-primary font-medium shadow-sm">
          <MessagePrimitive.Parts />
        </div>
        <div className="aui-user-action-bar-wrapper absolute top-1/2 left-0 -translate-x-full -translate-y-1/2 pr-2">
          <UserActionBar />
        </div>
      </div>

      <BranchPicker className="aui-user-branch-picker col-span-full col-start-1 row-start-3 -mr-1 justify-end" />
    </MessagePrimitive.Root>
  );
};

const UserActionBar: FC = () => {
  return (
    <ActionBarPrimitive.Root
      hideWhenRunning
      autohide="not-last"
      className="aui-user-action-bar-root flex flex-col items-end"
    >
      <ActionBarPrimitive.Edit asChild>
        <TooltipIconButton tooltip="Edit" className="aui-user-action-edit p-4 icon-neutral transition-fast hover-lift">
          <PencilIcon />
        </TooltipIconButton>
      </ActionBarPrimitive.Edit>
    </ActionBarPrimitive.Root>
  );
};

const EditComposer: FC = () => {
  return (
    <MessagePrimitive.Root className="aui-edit-composer-wrapper mx-auto flex w-full max-w-(--thread-max-width) flex-col px-4 py-3">
      <ComposerPrimitive.Root className="aui-edit-composer-root ml-auto flex w-full max-w-[85%] flex-col rounded-xl card-base dark:glass card-interactive">
        <ComposerPrimitive.Input
          className="aui-edit-composer-input w-full resize-none outline-none text-primary text-sm placeholder:text-secondary placeholder:opacity-60 font-medium min-h-12 max-h-28 px-0 py-0"
          autoFocus
        />
        <div className="aui-edit-composer-footer mx-0 mt-1 flex items-center gap-0.5 self-end">
          <ComposerPrimitive.Cancel asChild>
            <Button variant="ghost" size="sm" className="btn-neutral rounded-lg shadow-sm transition-fast">
              Cancel
            </Button>
          </ComposerPrimitive.Cancel>
          <ComposerPrimitive.Send asChild>
            <Button size="sm" className="btn-primary rounded-lg shadow-sm transition-fast">
              Update
            </Button>
          </ComposerPrimitive.Send>
        </div>
      </ComposerPrimitive.Root>
    </MessagePrimitive.Root>
  );
};

const BranchPicker: FC<BranchPickerPrimitive.Root.Props> = ({
  className,
  ...rest
}) => {
  return (
    <BranchPickerPrimitive.Root
      hideWhenSingleBranch
      className={cn(
        "aui-branch-picker-root mr-2 -ml-2 inline-flex items-center text-muted-foreground text-xs gap-2 transition-smooth",
        className,
      )}
      {...rest}
    >
      <BranchPickerPrimitive.Previous asChild>
        <TooltipIconButton tooltip="Previous" className="hover-glow transition-smooth">
          <ChevronLeftIcon className="text-indigo-500" />
        </TooltipIconButton>
      </BranchPickerPrimitive.Previous>
      <span className="aui-branch-picker-state font-medium text-xs px-2 py-1 rounded-lg glass">
        <BranchPickerPrimitive.Number /> / <BranchPickerPrimitive.Count />
      </span>
      <BranchPickerPrimitive.Next asChild>
        <TooltipIconButton tooltip="Next" className="hover-glow transition-smooth">
          <ChevronRightIcon className="text-cyan-500" />
        </TooltipIconButton>
      </BranchPickerPrimitive.Next>
    </BranchPickerPrimitive.Root>
  );
};
