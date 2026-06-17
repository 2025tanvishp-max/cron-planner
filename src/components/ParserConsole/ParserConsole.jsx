import { useState } from "react";

import CronJobInput from "./CronJobInput";
import FieldTokenBreakdownGrid from "./FieldTokenBreakdownGrid";
import TranslationPanel from "./TranslationPanel";

import ExecutionTimeline from "../PlannerStage/ExecutionTimeline";
import HorizontalGanttTimeline from "../PlannerStage/HorizontalGanttTimeline";
import VisualGridCalendar from "../PlannerStage/VisualGridCalendar";

import PlannerTelemetryHUD from "../TelemetryHUD/PlannerTelemetryHUD";
import CompiledCrontabSnippet from "../TelemetryHUD/CompiledCrontabSnippet";
import ConflictPanel from "../TelemetryHUD/ConflictPanel";
import PriorityQueuePanel from "../TelemetryHUD/PriorityQueuePanel";

import { parseCronExpression } from "../../utils/cronParser";
import { translateCron } from "../../utils/cronTranslator";
import { generateNextExecutions } from "../../utils/timelineGenerator";
import { detectConflicts } from "../../utils/conflictDetector";

function ParserConsole() {

  const [cronJobs, setCronJobs] =
    useState([
      {
        expression:
          "*/15 0-4 * * 1-5",
        priority:
          "HIGH",
      },
    ]);

  const updateJob = (
    index,
    value
  ) => {

    const updated =
      [...cronJobs];

    updated[index] = {
      ...updated[index],
      expression:
        value,
    };

    setCronJobs(updated);
  };

  const updatePriority = (
    index,
    priority
  ) => {

    const updated =
      [...cronJobs];

    updated[index] = {
      ...updated[index],
      priority,
    };

    setCronJobs(updated);
  };

  const addJob = () => {

    setCronJobs([
      ...cronJobs,
      {
        expression:
          "* * * * *",
        priority:
          "LOW",
      },
    ]);

  };

  const removeJob = (
    index
  ) => {

    const updated =
      cronJobs.filter(
        (_, i) =>
          i !== index
      );

    setCronJobs(updated);

  };

  const primaryCron =
    cronJobs[0]
      ?.expression ||
    "* * * * *";

  let translations = [];
  let executions = [];
  let conflicts = [];
  let error = "";

  try {

    translations =
      translateCron(
        primaryCron
      );

    const parsedCron =
      parseCronExpression(
        primaryCron
      );

    executions =
      generateNextExecutions(
        parsedCron,
        50
      );

    const allJobExecutions =
      cronJobs.map(
        (job, index) => {

          const parsed =
            parseCronExpression(
              job.expression
            );

          return {
            name:
              `Cron Job ${index + 1}`,
            priority:
              job.priority,
            expression:
              job.expression,
            executions:
              generateNextExecutions(
                parsed,
                50
              ),
          };

        }
      );

    conflicts =
      detectConflicts(
        allJobExecutions
      );

  } catch (err) {

    error =
      err.message;

  }

  return (
    <>

      {/* Fireflies */}

      <div className="firefly"></div>
      <div className="firefly"></div>
      <div className="firefly"></div>
      <div className="firefly"></div>
      <div className="firefly"></div>
      <div className="firefly"></div>
      <div className="firefly"></div>
      <div className="firefly"></div>
      <div className="firefly"></div>
      <div className="firefly"></div>
      <div className="firefly"></div>
      <div className="firefly"></div>

      <div className="parser-console">

        <h2>
          Cron Expression Input
        </h2>

        <div className="title-divider"></div>

        <button
          className="add-job-btn"
          onClick={addJob}
        >
          + Add Cron Job
        </button>

        {cronJobs.map(
          (job, index) => (
            <div
              key={index}
              className="cron-job-wrapper"
            >

              <CronJobInput
                index={index}
                value={
                  job.expression
                }
                onChange={
                  updateJob
                }
                onRemove={
                  removeJob
                }
                canRemove={
                  cronJobs.length > 1
                }
              />

              <select
                className="priority-select"
                value={
                  job.priority
                }
                onChange={(e) =>
                  updatePriority(
                    index,
                    e.target.value
                  )
                }
              >
                <option value="HIGH">
                  HIGH
                </option>

                <option value="MEDIUM">
                  MEDIUM
                </option>

                <option value="LOW">
                  LOW
                </option>

              </select>

            </div>
          )
        )}

        {error ? (
          <div className="error-panel">
            {error}
          </div>
        ) : (
          <>

            <FieldTokenBreakdownGrid
              expression={
                primaryCron
              }
            />

            <TranslationPanel
              translations={
                translations
              }
            />

            <ExecutionTimeline
              executions={
                executions
              }
            />

            <HorizontalGanttTimeline
              executions={
                executions
              }
            />

            <PlannerTelemetryHUD
              executionCount={
                executions.length
              }
              timezone={
                Intl.DateTimeFormat()
                  .resolvedOptions()
                  .timeZone
              }
              parserStatus="VALID"
              conflictCount={
                conflicts.length
              }
            />

            <PriorityQueuePanel
              jobs={
                cronJobs
              }
            />

            <ConflictPanel
              conflicts={
                conflicts
              }
            />

            <CompiledCrontabSnippet
              cron={
                primaryCron
              }
            />

            <VisualGridCalendar
              executions={
                executions
              }
            />

          </>
        )}

      </div>

    </>
  );
}

export default ParserConsole;