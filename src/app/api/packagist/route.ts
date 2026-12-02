import { NextResponse } from "next/server";

const PACKAGIST_URL = "https://packagist.org/packages/devakshay/scheduler-list-laravel.json";
const GITHUB_REPO_URL = "https://api.github.com/repos/Akshayp2002/scheduler-list-laravel";

export async function GET() {
    try {
        const res = await fetch(PACKAGIST_URL, {
            next: { revalidate: 300 },
            headers: {
                Accept: "application/json",
            },
        });

        let downloads: number | null = null;
        let stars: number | null = null;

        if (res.ok) {
            const data = await res.json();
            const total = data?.package?.downloads?.total;
            const ghStars = data?.package?.github_stars;
            downloads = typeof total === "number" ? total : null;
            stars = typeof ghStars === "number" ? ghStars : null;
        }

        if (stars === null) {
            const ghRes = await fetch(GITHUB_REPO_URL, {
                next: { revalidate: 300 },
                headers: {
                    Accept: "application/vnd.github+json",
                },
            }).catch(() => null);

            if (ghRes?.ok) {
                const ghData = await ghRes.json();
                if (typeof ghData?.stargazers_count === "number") {
                    stars = ghData.stargazers_count;
                }
            }
        }

        return NextResponse.json({ downloads, stars });
    } catch {
        return NextResponse.json({ downloads: null, stars: null }, { status: 200 });
    }
}
