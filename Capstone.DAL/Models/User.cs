using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema; 

namespace Capstone.DAL.Models
{
    public class User
    {
        [Key]
        [MaxLength(20)]
        public string UserName { get; set; } = string.Empty;

        [Required]
        [MinLength(8)]
        [MaxLength(20)]
        public string Password { get; set; } = string.Empty;

        [Required]
        public DateTime CreatedOn { get; set; } = DateTime.Now;

        [ForeignKey("Role")]
        public int RoleId { get; set; }

        public Role Role { get; set; } 


    }
}