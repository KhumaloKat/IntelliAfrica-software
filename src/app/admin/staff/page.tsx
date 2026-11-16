import { setInstructorRole } from "@/lib/admin/staff-actions";

export default function AdminStaffPage() {
  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Instructors</h1>
          <p>An instructor can mark attendance. Admin accounts are left unchanged.</p>
        </div>
      </div>
      <form action={setInstructorRole} className="admin-form admin-card">
        <label>
          Existing account email
          <input name="email" type="email" required />
        </label>
        <label>
          Role
          <select name="role" defaultValue="INSTRUCTOR">
            <option value="INSTRUCTOR">Instructor</option>
            <option value="STUDENT">Student</option>
          </select>
        </label>
        <button className="admin-btn" type="submit">
          Update role
        </button>
      </form>
    </>
  );
}
