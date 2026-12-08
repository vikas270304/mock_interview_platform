import React from "react";
export const dynamic = "force-dynamic";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import InterviewCard from "@/components/InterviewCard";

import { getCurrentUser } from "@/lib/actions/auth.action";
import {
    getInterviewsByUserId,
    getFeedbackByInterviewId,
} from "@/lib/actions/general.action";

const Page = async () => {
    const user = await getCurrentUser();

    if (!user) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <p>User not logged in</p>
            </div>
        );
    }

    const interviews = await getInterviewsByUserId(user.id!);

    // Check which interviews have already been completed
    const interviewsWithStatus = await Promise.all(
        (interviews || []).map(async (interview) => {
            const feedback = await getFeedbackByInterviewId({
                interviewId: interview.id,
                userId: user.id!,
            });

            return {
                interview,
                hasFeedback: !!feedback,
            };
        })
    );

    // No feedback = user still needs to take it
    const interviewsToTake = interviewsWithStatus
        .filter(({ hasFeedback }) => !hasFeedback)
        .map(({ interview }) => interview);

    // Feedback exists = interview has already been completed
    const completedInterviews = interviewsWithStatus
        .filter(({ hasFeedback }) => hasFeedback)
        .map(({ interview }) => interview);

    return (
        <>
            {/* CTA Section */}
            <section className="card-cta">
                <div className="flex flex-col gap-6 max-w-lg">
                    <h2>Get Interview-Ready with AI-Powered Practice & Feedback</h2>

                    <p className="text-lg">
                        Practice real interview questions and get instant feedback
                    </p>

                    <Button asChild className="btn-primary max-sm:w-full">
                        <Link href="/interview">Start an interview</Link>
                    </Button>
                </div>

                <Image
                    src="/robot.png"
                    alt="robo-dude"
                    width={400}
                    height={400}
                    className="max-sm:hidden"
                />
            </section>

            {/* Take an Interview */}
            <section className="flex flex-col gap-6 mt-8">
                <h2>Take an Interview</h2>

                <div className="interviews-section">
                    {interviewsToTake.length > 0 ? (
                        interviewsToTake.map((interview) => (
                            <InterviewCard
                                key={interview.id}
                                interviewId={interview.id}
                                userId={user.id!}
                                role={interview.role}
                                type={interview.type}
                                techstack={interview.techstack}
                                createdAt={interview.createdAt}
                            />
                        ))
                    ) : (
                        <p>There are no interviews to take</p>
                    )}
                </div>
            </section>

            {/* Your Interviews */}
            <section className="flex flex-col gap-6 mt-8">
                <h2>Your Interviews</h2>

                <div className="interviews-section">
                    {completedInterviews.length > 0 ? (
                        completedInterviews.map((interview) => (
                            <InterviewCard
                                key={interview.id}
                                interviewId={interview.id}
                                userId={user.id!}
                                role={interview.role}
                                type={interview.type}
                                techstack={interview.techstack}
                                createdAt={interview.createdAt}
                            />
                        ))
                    ) : (
                        <p>You haven't completed any interviews yet</p>
                    )}
                </div>
            </section>
        </>
    );
};

export default Page;