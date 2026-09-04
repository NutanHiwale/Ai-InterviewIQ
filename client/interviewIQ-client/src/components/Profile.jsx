import React, { useContext, useState } from 'react'
import { UserProvider } from './ContextProvider'
import moment from 'moment'
import PopUp from './PopUp'
import UpdateProfileForm from './UpdateProfileForm'
import Login from '../pages/Login'


function Profile() {



  const { userDetails } = useContext(UserProvider)
  const [isEditEnabled, setIsEditEnabled] = useState(false)



  function calculateAge(dob) {
    if (!dob) return null

    const age = moment().diff(dob, 'years')

    return age
  }

  // console.log(userDetails,'user details')


  return (
    <div className="min-h-screen p-8">

      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">
          My Profile
        </h1>

        <p className="mt-1 text-[var(--text-secondary)]">
          Manage your personal information
        </p>
      </div>

      {/* Profile Card */}
      <div className="max-w-3xl rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-8 shadow-xl backdrop-blur-md">

        {/* Card Header */}
        <div className="mb-8 flex items-center justify-between border-b border-[var(--card-border)] pb-6">

          <div className="flex items-center gap-4">

            {/* Avatar */}
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--primary-color)] text-2xl font-bold text-white shadow-lg">
              {userDetails?.name?.charAt(0)?.toUpperCase()}
            </div>

            <div>
              <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                {userDetails?.name}
              </h2>

              <p className="text-sm text-[var(--text-secondary)]">
                {userDetails?.email}
              </p>
            </div>

          </div>

          {/* Edit Button */}
          <button
            onClick={() => setIsEditEnabled(true)}
            className="rounded-lg bg-[var(--primary-color)] px-5 py-2.5 font-medium text-white shadow-md transition hover:bg-[var(--primary-hover)] hover:scale-105"
          >
            Edit
          </button>

        </div>

        {/* Profile Information */}
        <div className="grid gap-5 sm:grid-cols-2">

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--input-bg)] p-5">
            <p className="text-sm text-[var(--text-muted)]">
              Full Name
            </p>
            <p className="mt-1 text-lg font-medium text-[var(--text-primary)]">
              {userDetails?.name || "N/A"}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--input-bg)] p-5">
            <p className="text-sm text-[var(--text-muted)]">
              Email
            </p>
            <p className="mt-1 text-lg font-medium text-[var(--text-primary)]">
              {userDetails?.email || "N/A"}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--input-bg)] p-5">
            <p className="text-sm text-[var(--text-muted)]">
              Age
            </p>
            <p className="mt-1 text-lg font-medium text-[var(--text-primary)]">
              {userDetails?.dob
                ? calculateAge(userDetails.dob)
                : "N/A"}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--input-bg)] p-5">
            <p className="text-sm text-[var(--text-muted)]">
              Phone Number
            </p>
            <p className="mt-1 text-lg font-medium text-[var(--text-primary)]">
              {userDetails?.phone || "N/A"}
            </p>
          </div>

        </div>

      </div>

      {/* Edit Popup */}
      {isEditEnabled && (
        <PopUp
          setIsEditEnabled={setIsEditEnabled}
          RenderComponent={UpdateProfileForm}
        />
      )}

    </div>
  );
}

export default Profile