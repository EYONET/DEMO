"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  buildDefaultFaqTree,
  resolveFaqNode,
} from "@/lib/faq-default";
import type { FaqButton, FaqChoices, FaqContact } from "@/lib/faq-default";
import { applyFaqTextOverrides } from "@/lib/faq-text";
import type { FaqTextSettings } from "@/lib/faq-text";
import type { PublicFaqNode } from "@/lib/faq";

type FaqOption = {
  label: string;
  answer: string;
  next?: string;
  action?: "quote" | "contact" | "end";
};

type FaqNode = {
  prompt: string;
  options: FaqOption[];
};

type ChatMessage = {
  id: number;
  text: string;
  from: "bot" | "user" | "thinking";
};

const THINKING_DELAY_MS = 3000;
// The default guided FAQ is click-only with short answers, so it replies faster.
const GUIDED_DELAY_MS = 700;

export default function FaqChat({
  publishedNodes,
  contact,
  textSettings,
}: {
  publishedNodes: PublicFaqNode[] | null;
  contact: FaqContact;
  textSettings?: FaqTextSettings;
}) {
  const { phone, email, businessHours } = contact;
  // With no complete published tree in the CMS, use the default guided FAQ.
  const guidedTree = useMemo(
    () =>
      publishedNodes
        ? null
        : applyFaqTextOverrides(
            buildDefaultFaqTree({ phone, email, businessHours }),
            textSettings ?? { scopeNote: "", nodes: {} },
          ),
    [publishedNodes, phone, email, businessHours, textSettings],
  );
  const [choices, setChoices] = useState<FaqChoices>({});
  const faqTree: Record<string, FaqNode> = publishedNodes
    ? Object.fromEntries(
        publishedNodes.map((node) => [
          node.id,
          {
            prompt: node.prompt,
            options: node.options.map((option) => ({
              label: option.label,
              answer: option.answer,
              ...(option.next_node_id ? { next: option.next_node_id } : {}),
              ...(option.action ? { action: option.action } : {}),
            })),
          },
        ]),
      )
    : {};
  const rootNode = guidedTree
    ? guidedTree.rootId
    : (publishedNodes?.find((node) => node.is_root)?.id ?? "main");
  const [isOpen, setIsOpen] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [activeNode, setActiveNode] = useState(rootNode);
  const nextMessageId = useRef(0);
  const thinkingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firstOption = useRef<HTMLButtonElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const chatLog = useRef<HTMLDivElement>(null);

  const node = guidedTree ? null : (faqTree[activeNode] ?? faqTree[rootNode]);
  const guidedCurrent = guidedTree ? resolveFaqNode(guidedTree, activeNode, choices) : null;

  function appendMessage(text: string, from: ChatMessage["from"]) {
    const id = nextMessageId.current++;
    setMessages((current) => [...current, { id, text, from }]);
  }

  function openChat() {
    setIsOpen(true);
    if (messages.length === 0) {
      if (guidedTree) {
        for (const bubble of resolveFaqNode(guidedTree, rootNode, choices).bubbles) {
          appendMessage(bubble, "bot");
        }
      } else {
        appendMessage(faqTree[rootNode].prompt, "bot");
      }
    }
  }

  function closeChat() {
    setIsOpen(false);
    launcher.current?.focus();
  }

  function selectGuidedButton(button: FaqButton) {
    if (isThinking || !guidedTree || !button.target) return;
    const target = button.target;
    const nextChoices = button.record
      ? { ...choices, [button.record]: button.label }
      : choices;

    appendMessage(button.label.replace(/^←\s*/, ""), "user");
    setChoices(nextChoices);
    setIsThinking(true);
    appendMessage("Thinking", "thinking");

    thinkingTimer.current = setTimeout(() => {
      setMessages((current) => current.filter((message) => message.from !== "thinking"));
      for (const bubble of resolveFaqNode(guidedTree, target, nextChoices).bubbles) {
        appendMessage(bubble, "bot");
      }
      setActiveNode(target);
      setIsThinking(false);
    }, GUIDED_DELAY_MS);
  }

  function selectOption(option: FaqOption) {
    if (isThinking) return;

    appendMessage(option.label, "user");
    setIsThinking(true);
    appendMessage("Thinking", "thinking");

    thinkingTimer.current = setTimeout(() => {
      setMessages((current) => current.filter((message) => message.from !== "thinking"));
      appendMessage(option.answer, "bot");

      if (option.action === "quote") {
        setActiveNode(rootNode);
        document.querySelector("#quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (option.action === "contact") {
        setActiveNode(rootNode);
        window.location.assign("/contact");
      } else if (
        option.next &&
        faqTree[option.next]
      ) {
        setActiveNode(option.next);
        appendMessage(faqTree[option.next].prompt, "bot");
      } else {
        setActiveNode(rootNode);
      }

      setIsThinking(false);
    }, THINKING_DELAY_MS);
  }

  useEffect(() => {
    if (isOpen && !isThinking) firstOption.current?.focus();
  }, [isOpen, isThinking, activeNode]);

  useEffect(() => {
    if (chatLog.current) chatLog.current.scrollTop = chatLog.current.scrollHeight;
  }, [messages]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && isOpen) closeChat();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(
    () => () => {
      if (thinkingTimer.current) clearTimeout(thinkingTimer.current);
    },
    [],
  );

  return (
    <>
      <button
        className="chat-launcher"
        ref={launcher}
        type="button"
        aria-label="Open frequently asked questions"
        aria-expanded={isOpen}
        aria-controls="faq-chat"
        onClick={() => (isOpen ? closeChat() : openChat())}
      >
        <svg className="chat-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.4-.8L4 20l1.8-4.1A7.5 7.5 0 1 1 20 11.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8.5 11.5h.01m3.49 0h.01m3.49 0h.01" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <span>Questions?</span>
      </button>

      <section className={`faq-chat${isOpen ? " is-open" : ""}`} id="faq-chat" aria-label="Frequently asked questions" aria-hidden={!isOpen} inert={!isOpen}>
        <div className="chat-header">
          <div className="chat-avatar" aria-hidden="true">✳</div>
          <div><strong>Crown Cleaning assistant</strong><small>Choose a question to get started</small></div>
          <button className="chat-close" type="button" aria-label="Close FAQ" onClick={closeChat}>×</button>
        </div>
        {guidedTree && <div className="chat-scope">{guidedTree.scopeNote}</div>}
        <div className="chat-messages" ref={chatLog} aria-live="polite" aria-relevant="additions">
          {messages.map((message) => (
            <div
              className={`${message.from === "user" ? "user-message" : "bot-message"}${message.from === "thinking" ? " thinking-message" : ""}`}
              key={message.id}
              role={message.from === "thinking" ? "status" : undefined}
            >
              {message.from === "thinking" ? (
                <><span className="thinking-label">Thinking</span><span className="thinking-dots" aria-hidden="true"><i /><i /><i /></span></>
              ) : message.text}
            </div>
          ))}
        </div>
        <div className="chat-options">
          {guidedCurrent ? (
            <>
              {[
                ...guidedCurrent.buttons,
                ...(guidedCurrent.buttons.some((button) => button.tone === "back")
                  ? []
                  : [{ label: "← Main questions", target: rootNode, tone: "back" as const }]),
              ].map((button, index) => {
                const className = `chat-option${button.tone === "back" ? " chat-option-back" : ""}${button.tone === "team" ? " chat-option-team" : ""}`;
                if (button.href) {
                  return (
                    <a
                      className={className}
                      href={button.href}
                      key={`${button.label}-${index}`}
                      onClick={() => {
                        // Page links (such as the service area) close the chat so the page is visible.
                        if (button.href?.startsWith("/")) setIsOpen(false);
                      }}
                    >
                      {button.label}
                    </a>
                  );
                }
                return (
                  <button
                    className={className}
                    disabled={isThinking}
                    key={`${button.label}-${index}`}
                    ref={index === 0 ? firstOption : undefined}
                    type="button"
                    onClick={() => selectGuidedButton(button)}
                  >
                    {button.label}
                  </button>
                );
              })}
            </>
          ) : (
            <>
              {node?.options.map((option, index) => (
                <button
                  className="chat-option"
                  disabled={isThinking}
                  key={option.label}
                  ref={index === 0 ? firstOption : undefined}
                  type="button"
                  onClick={() => selectOption(option)}
                >
                  {option.label}
                </button>
              ))}
              {activeNode !== rootNode && (
                <button
                  className="chat-option chat-option-back"
                  disabled={isThinking}
                  type="button"
                  onClick={() => {
                    appendMessage("Main questions", "user");
                    appendMessage(faqTree[rootNode].prompt, "bot");
                    setActiveNode(rootNode);
                  }}
                >
                  ← Main questions
                </button>
              )}
            </>
          )}
        </div>
        <div className="chat-footer">Guided FAQ · Responses are predefined, not AI-generated</div>
      </section>
    </>
  );
}
