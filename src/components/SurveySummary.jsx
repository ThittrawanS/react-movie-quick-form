import { CheckIcon, RefreshIcon } from "./Icons";

export default function SurveySummary({ submission, onRestart }) {
  return (
    <div>
      <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950">
        <h2 className="mb-4 flex items-center gap-2 text-base font-medium text-green-700 dark:text-green-300">
          <CheckIcon />
          ส่งแบบสำรวจสำเร็จ!
        </h2>
        <dl className="grid grid-cols-[7.5rem_1fr] gap-y-2.5 text-sm">
          <dt className="text-gray-500 dark:text-gray-400">ชื่อ:</dt>
          <dd className="font-medium text-gray-900 dark:text-gray-100">{submission.name}</dd>
          <dt className="text-gray-500 dark:text-gray-400">อีเมล:</dt>
          <dd className="font-medium break-all text-gray-900 dark:text-gray-100">{submission.email}</dd>
          <dt className="text-gray-500 dark:text-gray-400">หนังที่เลือก:</dt>
          <dd className="font-medium text-violet-600 dark:text-violet-300">{submission.movie}</dd>
        </dl>
        {submission.comment ? (
          <div className="mt-4 border-t border-green-200 pt-4 dark:border-green-900">
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">ความคิดเห็น:</p>
            <p className="rounded-md border border-gray-200 bg-white px-3 py-2.5 text-sm whitespace-pre-wrap text-gray-900 dark:border-slate-600 dark:bg-slate-800 dark:text-gray-100">
              {submission.comment}
            </p>
          </div>
        ) : null}
      </div>
      <button
        type="button"
        onClick={onRestart}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-950 px-4 py-2.5 text-sm text-white hover:bg-neutral-800 dark:bg-white dark:text-slate-900 dark:hover:bg-gray-200"
      >
        <RefreshIcon />
        ทำแบบสำรวจใหม่
      </button>
    </div>
  );
}
