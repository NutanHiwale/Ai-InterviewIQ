import React, { useContext, useState } from 'react'
import { UserProvider } from './ContextProvider'
import { toast } from 'react-toastify'
import { api } from '../apis/interceptors'

function UpdateProfileForm({ setIsEditEnabled }) {

    const { userDetails, setUserDetails } = useContext(UserProvider) // {name : "bharat",dob:"",email:"bharat@gmail.com"}

    const [user, setUser] = useState(userDetails) // {name : "nitesh",dob:"",email:"bharat@gmail.com"}

    function updateForm(value, keyName) {
        const newDetails = { ...user }

        newDetails[keyName] = value

        setUser(newDetails)
    }

    async function updateProfile(e) {
        e.preventDefault()

        // Compare prev data (userDetails) and new data (user)

        const updatedRecords = {} // {name : "nitesh"}

        for (let key in userDetails) {
            // If userDetails[name] !== user[name] then updatedRecords[name] = user.name
            if (userDetails[key] !== user[key]) {
                updatedRecords[key] = user[key]
            }
        }

        try {

            const update = await api.patch('/user/updateProfile', updatedRecords)

            const updatedUser = update.data.updatedUser

            setUserDetails(updatedUser)

            localStorage.setItem("user", JSON.stringify(updatedUser))

            setIsEditEnabled(false)
        }
        catch (err) {
            console.log(err)

            const message =
                err.response?.data?.message ||
                err.message ||
                "Failed to update profile"

            toast.error(message)
        }
        // catch (err) {
        //     console.log(err.message)

        //     toast.error(err.message)
        // }
    }
    return (
        <form
            className="flex flex-col gap-5"
            onSubmit={updateProfile}
        >

            {/* Name */}
            <div className="flex flex-col gap-2">
                <label
                    htmlFor="name"
                    className="text-sm font-medium text-[var(--text-secondary)]"
                >
                    Full Name
                </label>

                <input
                    type="text"
                    required
                    name="name"
                    id="name"
                    value={user.name}
                    onChange={(e) =>
                        updateForm(e.target.value, 'name')
                    }
                    className="
                    w-full rounded-lg border
                    border-[var(--input-border)]
                    bg-[var(--input-bg)]
                    px-4 py-3
                    text-[var(--text-primary)]
                    outline-none
                    transition
                    focus:border-[var(--primary-color)]
                    focus:ring-2
                    focus:ring-[var(--primary-color)]/20
                "
                />
            </div>

            {/* DOB */}
            <div className="flex flex-col gap-2">
                <label
                    htmlFor="dob"
                    className="text-sm font-medium text-[var(--text-secondary)]"
                >
                    Date of Birth
                </label>

                <input
                    type="date"
                    name="dob"
                    id="dob"
                    value={user.dob}
                    onChange={(e) =>
                        updateForm(e.target.value, 'dob')
                    }
                    className="
                    w-full rounded-lg border
                    border-[var(--input-border)]
                    bg-[var(--input-bg)]
                    px-4 py-3
                    text-[var(--text-primary)]
                    outline-none
                    transition
                    focus:border-[var(--primary-color)]
                    focus:ring-2
                    focus:ring-[var(--primary-color)]/20
                "
                />
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-2">
                <label
                    htmlFor="phone"
                    className="text-sm font-medium text-[var(--text-secondary)]"
                >
                    Phone Number
                </label>

                <input
                    type="text"
                    required
                    name="phone"
                    id="phone"
                    value={user.phone}
                    onChange={(e) =>
                        updateForm(e.target.value, 'phone')
                    }
                    className="
                    w-full rounded-lg border
                    border-[var(--input-border)]
                    bg-[var(--input-bg)]
                    px-4 py-3
                    text-[var(--text-primary)]
                    outline-none
                    transition
                    focus:border-[var(--primary-color)]
                    focus:ring-2
                    focus:ring-[var(--primary-color)]/20
                "
                />
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 pt-2">

                <button
                    type="button"
                    onClick={() => setIsEditEnabled(false)}
                    className="
                    rounded-lg border
                    border-[var(--input-border)]
                    px-5 py-2.5
                    font-medium
                    text-[var(--text-secondary)]
                    transition
                    hover:bg-[var(--input-focus-bg)]
                    hover:text-[var(--text-primary)]
                "
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="
                    rounded-lg
                    bg-[var(--primary-color)]
                    px-5 py-2.5
                    font-medium
                    text-white
                    shadow-md
                    transition
                    hover:bg-[var(--primary-hover)]
                    hover:shadow-lg
                "
                >
                    Save Changes
                </button>

            </div>

        </form>
    )
}

export default UpdateProfileForm