   export function ApplyJob () {

     return <div>
        <h1>Apply for Job</h1>

        <form action="">
            {/* full name*/ }
             <div>
               <label>Full name</label>

               <input type="text" name="name" placeholder="Enter full name"/>

             </div>  
             

            {/* email*/ }

             <div>
               <label>Email</label>

               <input type="email " name ="email" placeholder="you@example.com"/>

             </div>  
             

            {/*  phone */ }

            <div>
               <label>Phone</label>

               <input type="text " name ="phone" placeholder="1234567897"/>

             </div>  

            {/*  exp*/ }

            <div>
               <label>Yeaer of Expericence</label>

               <input type="number " name ="expericence" />

             </div>  

             {/* current company*/ }
             <div>
               <label>Current Company</label>
               <input type="text" name="CurrentCompany" />
             </div>

             {/* expected salary */}
             <div>
               <label>Expected Salary</label>

               <input type="number " name ="ExpectedSalary"/>

             </div>  

             {/* skills */}
             <div>
               <label>Skills</label>

               <input 
               type="Skills "
                name ="Skills" 
                placeholder="React, Node Js, SQL..."/>

             </div>  

             {/* location preference ->(remote, hybrid, on-site) */}
             <div>
               <label>Work location Preference</label>

              <select name="Location">
               <option value="">Select the preference</option>
               <option value="remote">Remote</option>
               <option value="hybrid">Hybrid</option>
               <option value="on-site">On-site</option>
              </select>

             </div>  

             {/* coverletter -> textarea */}

             <div>
               <label>Cover Letter</label>
               <textarea name="coverLetter" rows="7" placeholder="Tell us why you are a good fit...">

               </textarea>
             </div>

             {/* Resume */}

             <div>
               <label>Resume</label>
               <input type="file"  accept=".pdf, .doc,.docx"/>
             </div>

              <div>
               <label><input type="checkbox" name="terms"/> I agree to the terms</label>
              </div>

              <button type="submit">Submit Application</button>
        </form>
     </div>
}