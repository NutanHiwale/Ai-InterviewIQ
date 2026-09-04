import React from 'react'

function PopUp({ setIsEditEnabled, RenderComponent }) {

    if (!RenderComponent) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">

            <div className="w-[450px] max-w-[90%] rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-2xl backdrop-blur-xl">

                {/* Header */}
                <div className="mb-6 flex items-center justify-between">

                    <div>
                        <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                            Edit Profile
                        </h2>

                        <p className="mt-1 text-sm text-[var(--text-secondary)]">
                            Update your personal information
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsEditEnabled(false)}
                        className="flex h-9 w-9 items-center justify-center rounded-full
                        text-xl text-[var(--text-secondary)]
                        transition hover:bg-[var(--input-focus-bg)]
                        hover:text-[var(--text-primary)]"
                    >
                        ×
                    </button>

                </div>

                {/* Form */}
                <RenderComponent setIsEditEnabled={setIsEditEnabled} />

            </div>

        </div>
    )
}

export default PopUp