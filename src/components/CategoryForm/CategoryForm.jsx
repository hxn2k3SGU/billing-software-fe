import { useState } from 'react';
import './CategoryForm.css';
import { assets } from '../../../assets/assets';
import { toast } from 'react-hot-toast';
import { addCategory } from '../../Service/CategoryService.js';
import { useContext } from 'react';
import { AppContext } from '../../context/AppContext.jsx';
// import { useEffect } from 'react';
const CategoryForm = () => {
    const {categories,setCategories} = useContext(AppContext);
    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState(false);
    const [data, setData] = useState({
        name: '',
        description: '',
        bgColor: '#ffffff'
    });


    const onChangeHandler = (e) => {
        // lấy input value và name từ sự kiện
        const value = e.target.value;
        const name = e.target.name;
        setData({
            // cop ra dữ liệu cũ ra 
            ...data,
            // thay đổi giá trị của name tương ứng với value
            // ví dụ : nếu name của input là "name" thì sẽ cập nhật data.name = value mới
            [name]: value
        });
    }


    // function debug 
    // useEffect(() => {   
    //     console.log(data);
    // }, [data]);

    const onSubmitHandler = async (e) => {
        e.preventDefault(); // ngăn chặn hành động mặc định của form (submit)
        setLoading(true); // đặt loading thành true để hiển thị trạng thái đang tải
        if (!image) {
            toast.error('Select an image to upload!');
            setLoading(false)
            return;
        }
        const formData = new FormData();
        formData.append("category", JSON.stringify(data)); // thêm dữ liệu category vào formData
        formData.append("file", image); // thêm ảnh vào formData
        try {
            const response = await addCategory(formData); // gọi API để thêm category
            if (response.status === 201) {
                // ... là để clone data 
                setCategories([...categories, response.data]); // cập nhật danh sách categories trong context
                toast.success('Category added successfully!');
                setData({
                    name: '',
                    description: '',
                    bgColor: '#2c2c2c'
                });
                setImage(false); // reset image
            }
        } catch (error) {
            console.error('Response status:', error.response?.status);
            console.error('Response data:', error.response?.data);
            toast.error('Failed to add category, please try again later.');
        } finally {
            setLoading(false); // đặt loading về false sau khi hoàn thành
        }
    }
    return (
        <div className="category-form">
            <div className="mx-2 mt-2">
                <div className="row">
                    <div className="card col-md8 form-container">
                        <div className="card-body">
                            <form onSubmit={onSubmitHandler}>
                                <div className="mb-3">
                                    <label htmlFor="image" className="form-label">
                                        {/* // chọn ảnh upload nếu chưa có thì hiển thị ảnh mặc định
                                        // nếu upload thì hiển thị ảnh đã upload */}
                                        <img src={image ? URL.createObjectURL(image) : assets.upload}
                                            alt="" width={48} />
                                    </label>
                                    <input type="file" name="image" id="image" hidden onChange={(e) => setImage(e.target.files[0])} />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label" >Tên sản phẩm</label>
                                    <input type="text" name="name" id="name" className="form-control" placeholder="Category Name" onChange={onChangeHandler} value={data.name} />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="description" className="form-label" >Mô tả</label>
                                    <textarea name="description" id="description" className="form-control" placeholder="Description" rows={3} onChange={onChangeHandler} value={data.description} ></textarea>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="bgcolor" className="form-label">Màu background</label>
                                    <br />
                                    <input type="color" name="bgColor" id="bgcolor" placeholder="#ffffff" onChange={onChangeHandler} value={data.bgColor} />
                                </div>
                                <button type="submit" disabled={loading} className="btn btn-primary w-100">{loading ? "Loading..." : "Submit"}</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default CategoryForm;
