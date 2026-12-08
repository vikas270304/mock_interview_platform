import React from "react";
import { redirect } from "next/navigation";

import {
    getInterviewById,
    getFeedbackByInterviewId,
} from "@/lib/actions/general.action";
import { getCurrentUser } from "@/lib/actions/auth.action";

const Page = async ({ params }: RouteParams) => {
    const { id } = await params;

    const user = await getCurrentUser();

    if (!user) {
        redirect("/");
    }

    const interview = await getInterviewById(id);

    if (!interview) {
        redirect("/");
    }

    const feedback = await getFeedbackByInterviewId({
        interviewId: id,
        userId: user.id!,
    });

    if (!feedback) {
        redirect(`/interview/${id}`);
    }

    const glassCard =
        "rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_8px_30px_rgba(0,0,0,0.25)]";

    return (
        <main className="mx-auto w-full max-w-6xl px-4 py-8">

            {/* Header */}
            <section className="mb-8">
                <p className="mb-2 text-sm text-gray-400">
                    Interview Results
                </p>

                <h1 className="text-4xl font-bold text-white">
                    Interview Feedback
                </h1>

                <div className="mt-4 flex flex-wrap gap-3">
                    <span
                        className={`${glassCard} rounded-full px-4 py-2 text-sm text-gray-300`}
                    >
                        {interview.role}
                    </span>

                    <span
                        className={`${glassCard} rounded-full px-4 py-2 text-sm text-gray-300 capitalize`}
                    >
                        {interview.type}
                    </span>
                </div>
            </section>

            {/* Overall Score + Assessment */}
            <section className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-[280px_1fr]">

                {/* Score Card */}
                <div
                    className={`${glassCard} flex flex-col items-center justify-center p-8 text-center`}
                >
                    <p className="text-sm text-gray-400">
                        Overall Score
                    </p>

                    <div className="mt-3">
                        <span className="text-7xl font-bold text-white">
                            {feedback.totalScore}
                        </span>

                        <span className="text-2xl text-gray-500">
                            /100
                        </span>
                    </div>

                    <div className="mt-5 h-2 w-full max-w-[180px] overflow-hidden rounded-full bg-white/10">
                        <div
                            className="h-full rounded-full bg-primary"
                            style={{
                                width: `${feedback.totalScore}%`,
                            }}
                        />
                    </div>

                    <p className="mt-4 text-sm text-gray-400">
                        Overall Interview Performance
                    </p>
                </div>

                {/* Overall Assessment */}
                <div className={`${glassCard} p-7`}>
                    <p className="mb-2 text-sm text-gray-400">
                        Summary
                    </p>

                    <h2 className="mb-4 text-2xl font-semibold text-white">
                        Overall Assessment
                    </h2>

                    <p className="leading-7 text-gray-300">
                        {feedback.finalAssessment}
                    </p>
                </div>
            </section>

            {/* Performance Breakdown */}
            <section className="mb-10">
                <div className="mb-5">
                    <p className="text-sm text-gray-400">
                        Detailed Evaluation
                    </p>

                    <h2 className="mt-1 text-2xl font-bold text-white">
                        Performance Breakdown
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {feedback.categoryScores.map((category) => (
                        <div
                            key={category.name}
                            className={`${glassCard} p-6 transition-all duration-300 hover:bg-white/[0.06]`}
                        >
                            <div className="mb-4 flex items-center justify-between gap-4">
                                <h3 className="text-xl font-semibold text-white">
                                    {category.name}
                                </h3>

                                <span className="shrink-0 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1 text-sm font-semibold text-white">
                                    {category.score}/100
                                </span>
                            </div>

                            {/* Progress Bar */}
                            <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                                <div
                                    className="h-full rounded-full bg-primary"
                                    style={{
                                        width: `${category.score}%`,
                                    }}
                                />
                            </div>

                            <p className="leading-6 text-gray-400">
                                {category.comment}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Strengths + Areas for Improvement */}
            <section className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">

                {/* Strengths */}
                <div className={`${glassCard} p-7`}>
                    <div className="mb-5">
                        <p className="text-sm text-gray-400">
                            What went well
                        </p>

                        <h2 className="mt-1 text-2xl font-bold text-white">
                            Strengths
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {feedback.strengths.map((strength, index) => (
                            <div
                                key={index}
                                className="flex gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4"
                            >
                                <span className="mt-0.5 text-green-400">
                                    ✓
                                </span>

                                <p className="leading-6 text-gray-300">
                                    {strength}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Areas for Improvement */}
                <div className={`${glassCard} p-7`}>
                    <div className="mb-5">
                        <p className="text-sm text-gray-400">
                            What to improve
                        </p>

                        <h2 className="mt-1 text-2xl font-bold text-white">
                            Areas for Improvement
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {feedback.areasForImprovement.map((area, index) => (
                            <div
                                key={index}
                                className="flex gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4"
                            >
                                <span className="mt-0.5 text-yellow-400">
                                    •
                                </span>

                                <p className="leading-6 text-gray-300">
                                    {area}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final Assessment */}
            <section className={`${glassCard} p-7`}>
                <div className="mb-4">
                    <p className="text-sm text-gray-400">
                        Final Review
                    </p>

                    <h2 className="mt-1 text-2xl font-bold text-white">
                        Final Assessment
                    </h2>
                </div>

                <p className="max-w-5xl leading-7 text-gray-300">
                    {feedback.finalAssessment}
                </p>
            </section>
        </main>
    );
};

export default Page;