import './UserForm.css';
const UserForm = () => {
    return (
        <div className="user-form">
            <div className="mx-2 mt-2">
                <div className="row">
                    <div className="card col-md8 form-container">
                        <div className="card-body">
                            <form>
                                <div className="mb-3">
                                    <label htmlFor="image" className="form-label">
                                        <img src="https://placehold.co/48x48"
                                            alt="" width={48} />
                                    </label>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label" >Tên người dùng</label>
                                    <input type="text" name="name" id="name" className="form-control" placeholder="UserName" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label" >Mô tả</label>
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        className="form-control"
                                        placeholder="youremail@example.com"
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="password" className="form-label">Mật khẩu</label>
                                    <br />
                                    <input
                                        type="password"
                                        name="password"
                                        id="password"
                                        className="form-control"
                                        placeholder="Enter your password"
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn btn-warning w-100">Save</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default UserForm;