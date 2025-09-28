
import React, { useState } from "react";
import { Button, Modal, Rate, Input, Form, message } from "antd";
import { PlusCircleOutlined } from "@ant-design/icons";
const { TextArea } = Input;

const AddMovie = ({add}) => {

  const [messageApi, contextHolder] = message.useMessage();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [posterUrl, setPosterUrl] = useState("");

  const [rate, setRate] = useState(0);

  const handleTitle = (e) => {
    setTitle(e.target.value)
  }

  const handleDescription = (e) => {
    setDescription(e.target.value)
  }

  const handlePosterUrl = (e) => {
    setPosterUrl(e.target.value)
  }

  const handleRate = (e) => {
    setRate(e)
  }

  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

    const success = () => {
      messageApi.open({
        type: "success",
        content: "Movie added successfully!",
      });
    };


  const handleAddMovie = () => {
    const newMovie = {
      id: Math.random(),
      title,
      description,
      posterUrl,
      rate,
    }
    add(newMovie)
    handleOk()
    success();
  }

  return (
    <>
      {contextHolder}
      <Button type="primary" onClick={showModal}>
        <PlusCircleOutlined />
        Add Movie
      </Button>
      <Modal
        title="Adding a new movie"
        open={isModalOpen}
        onOk={handleAddMovie}
        onCancel={handleCancel}
      >
        <Form
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 14 }}
          layout="horizontal"
          style={{ maxWidth: 600 }}
        >
          <Form.Item label="Title">
            <Input
              value={title}
              onChange={(e) => handleTitle(e)}
              placeholder="The joker"
            />
          </Form.Item>

          <Form.Item label="Poster URL">
            <Input
              value={posterUrl}
              onChange={(e) => handlePosterUrl(e)}
              placeholder="http://google.com/movies/movie.jpg"
            />
          </Form.Item>

          <Form.Item label="Description">
            <TextArea
              value={description}
              onChange={(e) => handleDescription(e)}
              rows={4}
              placeholder="Movie description"
            />
          </Form.Item>

          <Form.Item label="Rate">
            <Rate value={rate} onChange={(e) => handleRate(e)} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default AddMovie;
