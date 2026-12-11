"use client";

import { useEffect, useState } from "react";
import PageTemplate from "@/components/PageTemplate";
import Image from "next/image";
import { principalApi, type Principal } from "@/lib/api-client";

export default function PrincipalPage() {
  const [principal, setPrincipal] = useState<Principal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    async function fetchPrincipal() {
      try {
        const response = await principalApi.get();
        setPrincipal(response.data);
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Unable to load principal profile.";
        setError(message);
      } finally {
        setLoading(false);
      }
    }

    fetchPrincipal();
  }, []);

  return (
    <PageTemplate title="The Principal" subtitle="Leadership and vision">
      <div className="prose prose-lg max-w-none">

        {/* Loading skeleton */}
        {loading && (
          <div className="animate-pulse">
            <div className="flex flex-col md:flex-row gap-8 mb-8">
              <div className="md:w-1/3">
                <div className="w-full aspect-square bg-gray-200 rounded-lg" />
              </div>
              <div className="md:w-2/3 space-y-4 pt-2">
                <div className="bg-gray-200 h-8 rounded w-2/3" />
                <div className="bg-gray-200 h-5 rounded w-1/3" />
                <div className="bg-gray-200 h-4 rounded w-full" />
                <div className="bg-gray-200 h-4 rounded w-full" />
                <div className="bg-gray-200 h-4 rounded w-3/4" />
              </div>
            </div>
            <div className="bg-gray-200 h-6 rounded w-1/3 mb-4" />
            <div className="space-y-3 bg-gray-50 p-6 rounded-lg">
              <div className="bg-gray-200 h-4 rounded w-full" />
              <div className="bg-gray-200 h-4 rounded w-full" />
              <div className="bg-gray-200 h-4 rounded w-5/6" />
            </div>
          </div>
        )}

        {/* Error state */}
        {error && !loading && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-gray-500">{error}</p>
          </div>
        )}

        {/* Content */}
        {!loading && !error && principal && (
          <>
            <div className="flex flex-col md:flex-row gap-8 mb-8">
              {/* Photo */}
              <div className="md:w-1/3">
                <div className="w-full aspect-square bg-[#3d4d6f]/10 rounded-lg overflow-hidden relative">
                  {principal.photo_url && !imageError ? (
                    <Image
                      src={principal.photo_url}
                      alt={principal.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <svg className="w-20 h-20 text-[#3d4d6f]/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>

              {/* Name, title, bio */}
              <div className="md:w-2/3">
                <h2 className="text-3xl font-bold text-[#3d4d6f] mb-2">{principal.name}</h2>
                <p className="text-xl text-gray-600 mb-4">{principal.title}</p>
                <div
                  className="text-gray-700 prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: principal.bio }}
                />
              </div>
            </div>

            {/* Message */}
            <h3 className="text-2xl font-bold text-[#3d4d6f] mb-4">Message from the Principal</h3>
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-[#3d4d6f]">
              <div
                className="text-gray-700 prose prose-lg max-w-none [&_p]:italic"
                dangerouslySetInnerHTML={{ __html: principal.message }}
              />
              <p className="mt-4 font-semibold text-gray-700 not-italic">
                — {principal.name}, {principal.title}
              </p>
            </div>
          </>
        )}
      </div>
    </PageTemplate>
  );
}
