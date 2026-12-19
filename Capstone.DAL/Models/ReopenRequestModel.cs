using System.ComponentModel.DataAnnotations;

namespace Capstone.DAL.Models
{
    public class ReopenRequestModel
    {
        [Required]
        public int RequestId { get; set; }

        [Required]
        [MaxLength(50)]
        public string Justification { get; set; } = string.Empty;
    }
}