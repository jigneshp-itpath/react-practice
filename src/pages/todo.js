import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from "yup";
import { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { setTodoState, deleteTodoState } from '../store/todoSlice';


const validationSchema = Yup.object({
  title: Yup.string().required("Title required"),
  description: Yup.string().required("Description required"),
});

function Todo() {

    const dispatch = useDispatch();
    const list = useSelector((state) => state.todo.list);
    
    const [searchQuery, setSearchQuery] = useState('');

    const filtered = searchQuery.trim() === '' 
      ? list 
      : list.filter(todo => 
          todo.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
          todo.description.toLowerCase().includes(searchQuery.toLowerCase())
        );

    return (
      <div style={{padding: '20px'}}>
        <h2>Todo List</h2>
        <Formik
          initialValues={{ title: '', description: '' }}
          validationSchema={validationSchema}
          onSubmit={(values, { resetForm }) => {
            dispatch(setTodoState(values));
            resetForm();
          }}
        >
          <Form>
              <div>
                <label htmlFor="title">Title:</label>
                <Field name="title" type="text" />
                <ErrorMessage name="title" component="div" style={{color: 'red'}} />
              </div>
              <div>
                <label htmlFor="description">Description:</label>
                <Field name="description" type="text" />
                <ErrorMessage name="description" component="div" style={{color: 'red'}} />
              </div>
              <button type="submit">Add Todo</button>
            </Form>
          </Formik>

          <div style={{marginTop: '30px'}}>
            <h3>Todo Items ({filtered.length})</h3>

            <div> 
              Search Results: 
              <input 
                type="text" 
                placeholder="Search todos..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {filtered.length === 0 ? (
              <p>No todos yet. Add one above!</p>
            ) : (
              <ul style={{listStyle: 'none', padding: 0}}>
                {filtered.map((todo, index) => (
                  <li key={index} style={{
                    border: '1px solid #ddd',
                    padding: '10px',
                    marginBottom: '10px',
                    backgroundColor: '#f9f9f9'
                  }}>
                    <strong>{todo.title}</strong>
                    <p style={{margin: '5px 0'}}>{todo.description}</p>
                    <button onClick={() => dispatch(deleteTodoState(index))}>Delete</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>    
      
    );
}   

export default Todo;