import axios from 'axios';

// xuất một hàm hằng để thêm giỏ hàng
// hàm này sẽ gửi một yêu cầu POST đến API để thêm một danh mục mới
// hàm này nhận một đối tượng category làm tham số
// và trả về một Promise chứa kết quả của yêu cầu
// nếu thành công, nó sẽ trả về dữ liệu của danh mục mới được thêm vào
// nếu thất bại, nó sẽ trả về lỗi
// sử dụng axios để gửi yêu cầu HTTP
// axios là một thư viện phổ biến để gửi yêu cầu HTTP trong JavaScript
// axios sẽ tự động chuyển đổi dữ liệu JSON thành đối tượng JavaScript
// và ngược lại, giúp việc làm việc với API trở nên dễ dàng hơn
export const addCategory = async (category)=> {
    return await axios.post('http://localhost:8080/api/v1.0/categories', category);
}

// hàm read
export const getCategories = async () => {
    return await axios.get('http://localhost:8080/api/v1.0/categories');
}

export const deleteCategory = async (categoryId) => {
    return await axios.delete(`http://localhost:8080/api/v1.0/categories/${categoryId}`);
}