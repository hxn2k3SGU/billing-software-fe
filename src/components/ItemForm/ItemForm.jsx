import './ItemForm.css';
const ItemForm = () => {
    return (
        <div className="item-form">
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
                                    <label htmlFor="name" className="form-label" >Tên sản phẩm</label>
                                    <input type="text" name="name" id="name" className="form-control" placeholder="Category Name" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="category">Kho hàng</label>
                                    <select name="category" id="category" className='form-control' >
                                        <option value="">--SELECT CATEGORY--</option>
                                        <option value="Category 1">Category 1</option>
                                        <option value="Category 2">Category 2</option>
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="price" className="form-label">Giá</label>
                                    <input type="number" name="price" id="price" className="form-control" placeholder="Price" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="description" className="form-label" >Mô tả</label>
                                    <textarea name="description" id="description" className="form-control" placeholder="Description" rows={3}></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary w-100">Save</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}
export default ItemForm;