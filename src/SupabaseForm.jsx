import { useForm } from "react-hook-form";
import { supabase } from "./supabaseClient";
import "./SupabaseForm.css";

export default function SupabaseForm() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            isPublic: false,
            priorityLevel: "Low",
        },
    });

    const onSubmit = async (formData) => {
        const { error } = await supabase.from("portal_submissions").insert([
            {
                projectName: formData.projectName,
                developerEmail: formData.developerEmail,
                priorityLevel: formData.priorityLevel,
                deploymentDate: formData.deploymentDate,
                versionNumber: Number(formData.versionNumber),
                isPublic: !!formData.isPublic,
                repositoryUrl: formData.repositoryUrl,
                teamLead: formData.teamLead,
                budgetCode: formData.budgetCode,
                description: formData.description,
            },
        ]);

        if (error) {
            console.error(error);
            alert("Submit failed: " + error.message);
            return;
        }

        alert("Submitted successfully!");
        reset();
    };

    return (
        <div className="page">
            <h1>Supabase Portal Form</h1>
            <form className="form" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid">

                    <div className="field">
                        <label>Project Name</label>
                        <input
                            type="text"
                            placeholder="Enter project name"
                            {...register("projectName", {
                                required: "Project name is required",
                                minLength: { value: 5, message: "Min 5 characters" },
                            })}
                        />
                        {errors.projectName && (
                            <p className="error">{errors.projectName.message}</p>
                        )}
                    </div>


                    <div className="field">
                        <label>Developer Email</label>
                        <input
                            type="email"
                            placeholder="dev@email.com"
                            {...register("developerEmail", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Must be a valid email",
                                },
                            })}
                        />
                        {errors.developerEmail && (
                            <p className="error">{errors.developerEmail.message}</p>
                        )}
                    </div>


                    <div className="field">
                        <label>Priority Level</label>
                        <select
                            {...register("priorityLevel", { required: "Priority is required" })}
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                        {errors.priorityLevel && (
                            <p className="error">{errors.priorityLevel.message}</p>
                        )}
                    </div>

                    <div className="field">
                        <label>Deployment Date</label>
                        <input
                            type="date"
                            {...register("deploymentDate", {
                                required: "Deployment date is required",
                            })}
                        />
                        {errors.deploymentDate && (
                            <p className="error">{errors.deploymentDate.message}</p>
                        )}
                    </div>


                    <div className="field">
                        <label>Version Number</label>
                        <input
                            type="number"
                            step="1"
                            {...register("versionNumber", {
                                required: "Version number is required",
                                valueAsNumber: true,
                                validate: (v) => v > 0 || "Must be greater than 0",
                            })}
                        />
                        {errors.versionNumber && (
                            <p className="error">{errors.versionNumber.message}</p>
                        )}
                    </div>


                    <div className="field checkboxField">
                        <label>
                            <input type="checkbox" {...register("isPublic")} />
                            Public Project
                        </label>
                    </div>


                    <div className="field">
                        <label>Repository URL</label>
                        <input
                            type="url"
                            placeholder="https://github.com/..."
                            {...register("repositoryUrl", {
                                required: "Repo URL is required",

                            })}
                        />
                        {errors.repositoryUrl && (
                            <p className="error">{errors.repositoryUrl.message}</p>
                        )}
                    </div>


                    <div className="field">
                        <label>Team Lead</label>
                        <input
                            type="text"
                            placeholder="Team lead name"
                            {...register("teamLead", { required: "Team lead is required" })}
                        />
                        {errors.teamLead && (
                            <p className="error">{errors.teamLead.message}</p>
                        )}
                    </div>

                    <div className="field">
                        <label>Budget Code</label>
                        <input
                            type="password"
                            placeholder="Max 8 chars"
                            {...register("budgetCode", {
                                required: "Budget code is required",
                                maxLength: { value: 8, message: "Max 8 characters" },
                            })}
                        />
                        {errors.budgetCode && (
                            <p className="error">{errors.budgetCode.message}</p>
                        )}
                    </div>


                    <div className="field full">
                        <label>Description</label>
                        <textarea
                            rows="4"
                            placeholder="Max 200 characters"
                            {...register("description", {
                                maxLength: { value: 200, message: "Max 200 characters" },
                            })}
                        />
                        {errors.description && (
                            <p className="error">{errors.description.message}</p>
                        )}
                    </div>
                </div>

                <button className="submit" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit to Supabase"}
                </button>
            </form>
        </div>
    );
}