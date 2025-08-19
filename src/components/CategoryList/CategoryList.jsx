import { useContext } from "react";
import { AppContext } from '../../context/AppContext.jsx';
import { useState } from "react";
import './CategoryList.css';
import { deleteCategory } from "../../Service/CategoryService.js"
import { toast } from 'react-hot-toast';



const CategoryList = () => {
    // lấy mảng categories từ AppContext
    const { categories, setCategories } = useContext(AppContext);

    // state để lưu từ khóa tìm kiếm
    const [searchTerm, setSearchTerm] = useState('');

    // Lọc ra các category có tên chứa chuỗi searchTerm (không phân biệt hoa/thường)
    const filteredCategories = categories.filter(category =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase())
    );


    // Hàm xóa category theo ID
    // Sử dụng async/await để gọi API xóa category
    // Nếu xóa thành công (trả về mã 204), cập nhật lại state
    // Nếu thất bại, hiển thị thông báo lỗi
    // Do JS chỉ có một luồng thực thi nên cần sử dụng async/await để đảm bảo các thao tác diễn ra tuần tự
    // Nếu viết một hàm đồng bộ thì sẽ không thể chờ đợi kết quả từ API
    // Dẫn đến có thể bị treo UI hoặc không cập nhật đúng state
    // async await kết hợp với try/catch giúp chúng ta có thể xử lý lỗi một cách dễ dàng hơn
    // Hứng được các exceptions từ API và hiển thị thông báo lỗi cho người dùng
    const handleDeleteCategoryById = async (categoryId) => {
        try {
            // 
            const response = await deleteCategory(categoryId);
            if (response.status === 204) {
                // Cập nhật lại state loại bỏ category đã xóa
                const updateCategories = categories.filter(category => category.categoryId !== categoryId);
                setCategories(updateCategories);
                toast.success('Deteletion successful!')
            } else {
                console.error('Xóa thất bại, mã:', response.status);
            }
        } catch (error) {
            toast.error('Deletion failed, please try again later.', error);
        }
    };
    return (
        <div className="category-list-container" style={{
            height: "100vh",
            overflowY: "auto",
            overflowX: "hidden",
        }} >
            <div className="row pe-2">
                <div className="input-group mb-3">
                    <input
                        type="text"
                        name="keyword"
                        id="keyword"
                        placeholder="Search by keyword"
                        className="form-control"
                        onChange={(e) => setSearchTerm(e.target.value)}
                        // cập nhật giá trị searchTerm khi người dùng nhập vào
                        value={searchTerm}
                    // hiển thị giá trị hiện tại của searchTerm
                    />
                    <span className="input-group-text bg-warning">
                        <i className="bi bi-search"></i>
                    </span>
                </div>
            </div>

            <div className="row g-3 pe-2">
                {/* // Duyệt qua mảng categories đã lọc và hiển thị từng category
                // Sử dụng key là index vì đây là danh sách tĩnh
                // Mỗi category sẽ được hiển thị trong một card
                // Mỗi card sẽ có hình ảnh, tên và một nút xóa */}
                {filteredCategories.map((category, index) =>
                    <div key={index} className="col-12"  >
                        <div className="card p-3" style={{ backgroundColor: category.bgColor || '#f5f5f5' }}>
                            <div className="d-flex align-items-center">
                                <div style={{ marginRight: '15px' }} >
                                    <img src={category.imgUrl} alt={category.name} className="category-image" />
                                </div>
                                <div className="flex-grow-1">
                                    <h5 className="mb-1 text-white" style={{ color: "black" }} >{category.name}</h5>
                                    <p className="mb-0 text-white" >5 Items</p>
                                </div>
                                <div>
                                    <button onClick={() =>handleDeleteCategoryById(category.categoryId)}
                                        className="btn btn-danger btn-sm" >
                                        <i className="bi bi-trash">
                                        </i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
export default CategoryList;




